"""Python port of world/rooms: seeded dungeon generation and flood-fill distances.

The generator draws random numbers in the same order as the TypeScript reference (room width, height, x and y
per attempt; the shuffle of loop candidates; one bool per corridor), so a seed produces the same dungeon in both
languages.
"""

from __future__ import annotations

import math
from typing import Optional

from gamedna_kit import js_round

TILE_WALL, TILE_FLOOR, TILE_DOOR = 0, 1, 2


def flood_distances(width: int, height: int, tiles: list, x: int, y: int) -> list:
    dist = [-1] * (width * height)
    s = y * width + x
    if s < 0 or s >= len(tiles) or tiles[s] == TILE_WALL:
        return dist
    dist[s] = 0
    queue = [s]
    head = 0
    while head < len(queue):
        i = queue[head]
        head += 1
        ix = i % width
        d = dist[i] + 1

        def visit(j: int) -> None:
            if dist[j] == -1 and tiles[j] != TILE_WALL:
                dist[j] = d
                queue.append(j)

        if ix + 1 < width:
            visit(i + 1)
        if ix > 0:
            visit(i - 1)
        if i + width < width * height:
            visit(i + width)
        if i >= width:
            visit(i - width)
    return dist


def shuffle(rng, items: list) -> list:
    """A shuffled copy (Fisher-Yates), drawing one number per swap as the reference does."""
    out = list(items)
    for i in range(len(out) - 1, 0, -1):
        j = math.floor(rng.next() * (i + 1))
        out[i], out[j] = out[j], out[i]
    return out


def _dist2(a: dict, b: dict) -> float:
    return (a["cx"] - b["cx"]) ** 2 + (a["cy"] - b["cy"]) ** 2


def _sign(v: float) -> int:
    return (v > 0) - (v < 0)


def generate_dungeon(options: dict) -> dict:
    width, height, rng = options["width"], options["height"], options["rng"]
    max_rooms = options.get("maxRooms", 10)
    min_size = options.get("minSize", 4)
    margin = options.get("margin", 1)
    loops = options.get("loops", 0.15)
    max_size = max(min_size, options.get("maxSize", 9))
    attempts = options.get("attempts", max_rooms * 30)
    if min_size < 1 or min_size > width - 2 or min_size > height - 2:
        raise ValueError(f"a {min_size}-tile room does not fit a {width}x{height} map")

    rooms: list = []
    t = 0
    while t < attempts and len(rooms) < max_rooms:
        w = rng.int(min_size, min(max_size, width - 2))
        h = rng.int(min_size, min(max_size, height - 2))
        x = rng.int(1, width - 1 - w)
        y = rng.int(1, height - 1 - h)
        t += 1
        if any(x < r["x"] + r["w"] + margin and r["x"] < x + w + margin and y < r["y"] + r["h"] + margin and r["y"] < y + h + margin for r in rooms):
            continue
        rooms.append({"x": x, "y": y, "w": w, "h": h, "cx": x + (w >> 1), "cy": y + (h >> 1)})
    if not rooms:
        raise ValueError("no room was placed; raise attempts")

    # Prim's minimum spanning tree over room centers; ties go to the lower room index.
    n = len(rooms)
    linked = [0] * (n * n)
    links: list = []
    in_tree = [0] * n
    best = [math.inf] * n
    frm = [-1] * n

    def relax(i: int) -> None:
        for j in range(n):
            if not in_tree[j]:
                d = _dist2(rooms[i], rooms[j])
                if d < best[j]:
                    best[j] = d
                    frm[j] = i

    def link(a: int, b: int) -> None:
        linked[a * n + b] = linked[b * n + a] = 1
        links.append((a, b))

    in_tree[0] = 1
    relax(0)
    for _ in range(1, n):
        j = -1
        for i in range(n):
            if not in_tree[i] and (j < 0 or best[i] < best[j]):
                j = i
        in_tree[j] = 1
        link(frm[j], j)
        relax(j)

    # Loop candidates: each room's three nearest rooms that are not already linked.
    candidates: list = []
    for i in range(n):
        order = sorted((j for j in range(n) if j != i), key=lambda j: (_dist2(rooms[i], rooms[j]), j))
        for j in order[:3]:
            a, b = min(i, j), max(i, j)
            if not linked[a * n + b] and (a, b) not in candidates:
                candidates.append((a, b))
    count = js_round(min(1, max(0, loops)) * len(candidates))
    for a, b in shuffle(rng, candidates)[:count]:
        link(a, b)

    # Carve rooms, then corridors; a door is the corridor tile where a walk leaves or enters a room.
    tiles = [TILE_WALL] * (width * height)
    room_at = [-1] * (width * height)
    doors: list = []
    for i, r in enumerate(rooms):
        for y in range(r["y"], r["y"] + r["h"]):
            for x in range(r["x"], r["x"] + r["w"]):
                tiles[y * width + x] = TILE_FLOOR
                room_at[y * width + x] = i

    def door(t: int, room: int) -> None:
        if tiles[t] == TILE_DOOR:
            return
        tiles[t] = TILE_DOOR
        doors.append({"x": t % width, "y": t // width, "room": room})

    for a, b in links:
        ra, rb = rooms[a], rooms[b]
        horizontal_first = rng.bool()
        x, y = ra["cx"], ra["cy"]
        prev = y * width + x
        while x != rb["cx"] or y != rb["cy"]:
            if (x != rb["cx"]) if horizontal_first else (y == rb["cy"]):
                x += _sign(rb["cx"] - x)
            else:
                y += _sign(rb["cy"] - y)
            t = y * width + x
            if tiles[t] == TILE_WALL:
                tiles[t] = TILE_FLOOR
            was, now = room_at[prev], room_at[t]
            if was >= 0 and now < 0:
                door(t, was)
            elif was < 0 and now >= 0:
                door(prev, now)
            prev = t

    # Start and end: the two room centers farthest apart by walking distance.
    si, ei, far = 0, 0, -1
    distance = flood_distances(width, height, tiles, rooms[0]["cx"], rooms[0]["cy"])
    start_field = distance
    for i in range(len(rooms)):
        d = distance if i == 0 else flood_distances(width, height, tiles, rooms[i]["cx"], rooms[i]["cy"])
        for j in range(i + 1, len(rooms)):
            v = d[rooms[j]["cy"] * width + rooms[j]["cx"]]
            if v > far:
                far, si, ei = v, i, j
                start_field = d
    distance = start_field
    s, e = rooms[si], rooms[ei]
    for i, tile in enumerate(tiles):
        if tile != TILE_WALL and distance[i] == -1:
            raise RuntimeError(f"dungeon tile {i % width},{i // width} is unreachable")
    return {
        "width": width, "height": height, "tiles": tiles, "rooms": rooms,
        "links": [list(p) for p in links], "doors": doors,
        "start": {"x": s["cx"], "y": s["cy"]}, "end": {"x": e["cx"], "y": e["cy"]}, "distance": distance,
    }


PORTS_ROOMS: dict = {
    "kit/rooms": {"generateDungeon": generate_dungeon, "floodDistances": flood_distances},
}
