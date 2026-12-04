/**
 * HUD stylesheet, injected once as a single <style> element. System fonts only.
 * Sizes scale with vmin and clamp so 800x450 and phone landscape stay readable:
 * body text never drops below 14 CSS px; only spaced capital labels go down to 11 px.
 * Touch layout (src/input/core.ts touchLayoutFor, landscape): steer pads left 16..240 and pedals right 16..240,
 * both bottom 20..160; CAM and pause at right 16..132, top 16..68. The coarse-pointer block below moves the
 * timing panel under CAM/pause, the minimap beside the tower and narrows the dashboard to the gap between pads.
 */
export const HUD_CSS = `
.ah{position:absolute;inset:0;pointer-events:none;overflow:hidden;color:#fff;
 font-family:"Titillium Web","Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-weight:700;font-style:italic;
 text-transform:uppercase;line-height:1.2;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;
 --fs:clamp(14px,3.1vmin,20px);--fl:clamp(11px,2.3vmin,14px);--rh:calc(var(--fs)*1.55);
 --st:calc(env(safe-area-inset-top,0px) + clamp(10px,2.2vmin,20px));
 --sb:calc(env(safe-area-inset-bottom,0px) + clamp(10px,2.2vmin,20px));
 --sl:calc(env(safe-area-inset-left,0px) + clamp(10px,2.2vmin,20px));
 --sr:calc(env(safe-area-inset-right,0px) + clamp(10px,2.2vmin,20px));
 --mmh:clamp(120px,30vmin,240px);
 --plate:rgba(10,12,18,.82);--purple:#b445ff;--green:#1fd26e;--red:#ff2b2b;--amber:#ffb400;--apexred:#e10600;
 font-size:var(--fs);text-shadow:0 1px 3px rgba(0,0,0,.55)}
.ah *{box-sizing:border-box}
.ah-off{display:none!important}
.ah.ah-inmenu .ah-race{display:none}
.ah-lbl{font-size:var(--fl);letter-spacing:.12em;opacity:.75;font-weight:700}

/* standings board */
.ah-tower{position:absolute;top:var(--st);left:var(--sl);width:calc(var(--fs)*11.4);background:var(--plate);
 border-radius:4px;overflow:hidden;box-shadow:0 4px 18px rgba(0,0,0,.35)}
.ah-tw-h{display:flex;align-items:center;justify-content:space-between;gap:.5em;padding:.2em .55em;
 background:linear-gradient(90deg,var(--apexred),#8a0400);font-weight:900;letter-spacing:.06em}
.ah-tw-h .ah-lbl{opacity:.95}
.ah-tw-b{position:relative;height:calc(var(--rh)*var(--n,8))}
.ah-tw-p{position:absolute;left:0;top:0;width:2.1em;height:var(--rh);display:flex;align-items:center;justify-content:center;
 font-weight:900;background:rgba(255,255,255,.06);border-bottom:1px solid rgba(255,255,255,.06)}
.ah-row{position:absolute;left:2.1em;right:0;top:0;height:var(--rh);display:flex;align-items:center;gap:.4em;padding:0 .5em 0 .3em;
 border-bottom:1px solid rgba(255,255,255,.06);transition:transform .45s cubic-bezier(.2,.8,.2,1),background-color .2s;will-change:transform}
.ah-row .st{flex:none;width:4px;height:62%;border-radius:1px;background:var(--tc,#888);box-shadow:0 0 0 1px rgba(255,255,255,.25)}
.ah-row .cd{flex:1;font-weight:900;letter-spacing:.05em}
.ah-row .fl{flex:none;width:.55em;height:.55em;border-radius:50%;background:var(--purple)}
.ah-row .gp{font-weight:700;opacity:.9;text-align:right;min-width:4.6em}
.ah-row.me{background:#fff;color:#111;text-shadow:none}
.ah-row.fin .cd::after{content:"";display:inline-block;width:.75em;height:.75em;margin-left:.35em;vertical-align:-.08em;
 background:conic-gradient(#fff 0 25%,#000 0 50%,#fff 0 75%,#000 0) 0 0/50% 50%;border:1px solid #fff}

/* top-right timing */
.ah-tr{position:absolute;top:var(--st);right:var(--sr)}
.ah-tp{background:var(--plate);border-radius:4px;padding:.3em .6em;border-right:4px solid var(--apexred);min-width:calc(var(--fs)*11)}
.ah-tp-main{display:flex;align-items:baseline;justify-content:space-between;gap:.6em}
.ah-tp-main .lv{font-size:1.25em;font-weight:900}
.ah-tp-main .cur{font-size:1.45em;font-weight:900}
.ah-tp-sub{display:flex;gap:1em;justify-content:flex-end;margin-top:.1em}
.ah-tp-sub b{margin-left:.35em;font-weight:800;font-size:var(--fs);letter-spacing:0;opacity:1}
.ah-tp-sub b.pb{color:var(--green)}
.ah-tp-sub b.pu{color:var(--purple)}
.ah-tr-below{position:absolute;top:100%;right:0;margin-top:6px;display:flex;flex-direction:column;align-items:flex-end;gap:6px;width:max-content}
.ah-delta{padding:.15em .55em;border-radius:3px;font-weight:900;font-size:1.1em;color:#fff;text-shadow:none}
.ah-delta.g{background:var(--green);color:#03210f}
.ah-delta.r{background:var(--red)}
.ah-delta.pu{background:var(--purple)}
.ah-toast{padding:.25em .7em;border-radius:3px;background:var(--plate);border-left:4px solid #fff;font-weight:800;white-space:nowrap;
 animation:ah-in .22s ease-out}
.ah-toast.g{border-color:var(--green)}
.ah-toast.r{border-color:var(--red)}
.ah-toast.pu{border-color:var(--purple);background:linear-gradient(90deg,rgba(120,30,190,.92),rgba(60,10,100,.85))}

/* top center */
.ah-tc{position:absolute;top:var(--st);left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px}
.ah-pos{display:flex;align-items:baseline;background:var(--plate);border-radius:4px;padding:.05em .55em;border-bottom:3px solid var(--apexred)}
.ah-pos .pv{font-size:clamp(28px,7.5vmin,56px);font-weight:900;line-height:1.05}
.ah-pos .pt{font-size:calc(var(--fs)*1.1);opacity:.8;margin-left:.15em}
.ah-cam{padding:.15em .7em;border-radius:3px;background:rgba(0,0,0,.6);letter-spacing:.14em}

/* start lights */
.ah-lights{position:absolute;top:22%;left:50%;transform:translateX(-50%);display:flex;gap:calc(var(--fs)*.45);padding:calc(var(--fs)*.4);
 background:#0b0b0d;border-radius:6px;box-shadow:0 6px 24px rgba(0,0,0,.6)}
.ah-lu{display:flex;flex-direction:column;gap:calc(var(--fs)*.3);padding:calc(var(--fs)*.3);background:#1b1c20;border-radius:4px}
.ah-bulb{width:clamp(22px,6.5vmin,46px);height:clamp(22px,6.5vmin,46px);border-radius:50%;background:radial-gradient(circle at 40% 35%,#3a1416,#1a0607)}
.ah-lu.on .ah-bulb{background:radial-gradient(circle at 40% 35%,#ff8a80,#ff1a10 45%,#a00000);box-shadow:0 0 18px 4px rgba(255,30,20,.65)}

/* center banner and warnings */
.ah-bn{position:absolute;top:40%;left:50%;transform:translateX(-50%);text-align:center;white-space:nowrap;--c:#fff}
.ah-bn .k{display:inline-block;font-size:var(--fl);letter-spacing:.22em;padding:.2em .8em;background:var(--c);color:#111;text-shadow:none;font-weight:900}
.ah-bn .m{font-size:clamp(28px,8vmin,64px);font-weight:900;padding:0 .6em;
 background:linear-gradient(90deg,transparent,rgba(0,0,0,.6) 14%,rgba(0,0,0,.6) 86%,transparent);border-top:3px solid var(--c)}
.ah-bn.pu .m{color:#e7c8ff}
.ah-ww{position:absolute;top:56%;left:50%;transform:translateX(-50%);padding:.25em 1.2em;background:var(--red);border-radius:4px;
 font-size:clamp(22px,6vmin,44px);font-weight:900;letter-spacing:.08em;box-shadow:0 0 0 3px #fff;animation:ah-pulse 1s ease-in-out infinite}
.ah-ot{position:absolute;bottom:calc(100% + 10px);left:50%;transform:translateX(-50%);white-space:nowrap;padding:.2em .8em;border-radius:3px;
 background:rgba(0,0,0,.7);border-left:4px solid var(--amber);color:#ffe7a8}

/* dashboard */
.ah-dash{position:absolute;bottom:var(--sb);left:50%;transform:translateX(-50%);width:clamp(240px,46vmin,400px);
 background:linear-gradient(180deg,rgba(10,12,18,.62),rgba(10,12,18,.9));border-radius:10px;padding:calc(var(--fs)*.45) calc(var(--fs)*.6) calc(var(--fs)*.35)}
.ah-leds{display:grid;grid-template-columns:repeat(15,1fr);gap:3px}
.ah-led{aspect-ratio:1;border-radius:50%;background:#26282e;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.ah-led.lit.g{background:#22e05a;box-shadow:0 0 6px #22e05a}
.ah-led.lit.r{background:#ff2a2a;box-shadow:0 0 6px #ff2a2a}
.ah-led.lit.b{background:#3d7bff;box-shadow:0 0 6px #3d7bff}
.ah-leds.blink .ah-led.lit{background:#26282e;box-shadow:none}
.ah-rpm{height:4px;margin:5px 0 4px;background:rgba(255,255,255,.12);border-radius:2px;overflow:hidden}
.ah-rpm i{display:block;height:100%;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,#22e05a,#ff2a2a 70%,#3d7bff)}
.ah-dm{display:grid;grid-template-columns:auto 1fr auto auto;align-items:center;gap:calc(var(--fs)*.6)}
.ah-bar{display:flex;flex-direction:column;align-items:center;gap:2px}
.ah-bar .tr{position:relative;width:calc(var(--fs)*.6);height:calc(var(--fs)*3.2);background:rgba(255,255,255,.12);border-radius:2px;overflow:hidden}
.ah-bar .tr i{position:absolute;inset:0;transform-origin:50% 100%;transform:scaleY(0)}
.ah-bar.thr .tr i{background:var(--green)}
.ah-bar.brk .tr i{background:var(--red)}
.ah-spd{text-align:right;line-height:.95}
.ah-spd .v{font-size:clamp(34px,9vmin,68px);font-weight:900;letter-spacing:-.01em}
.ah-spd .ah-lbl{display:block}
.ah-gear{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:1.9em;padding:0 .2em;border:2px solid rgba(255,255,255,.5);border-radius:6px}
.ah-gear .v{font-size:clamp(28px,7vmin,54px);font-weight:900;line-height:1}

/* minimap */
.ah-mm{position:absolute;left:var(--sl);bottom:var(--sb);height:var(--mmh);background:rgba(10,12,18,.55);border-radius:8px;
 box-shadow:0 4px 18px rgba(0,0,0,.3)}
.ah-mm-c{position:absolute;inset:0;width:100%;height:100%}
.ah-fps{position:absolute;left:var(--sl);bottom:calc(var(--sb) + var(--mmh) + 6px);font-size:var(--fl);letter-spacing:.12em;opacity:.7}
.ah-mute{position:absolute;left:var(--sl);bottom:calc(var(--sb) + var(--mmh) + 6px + 1.7em);padding:.1em .6em;border-radius:3px;
 background:rgba(0,0,0,.65);border-left:3px solid var(--amber);font-size:var(--fl);letter-spacing:.14em}

/* overlays: start menu, pause, results */
.ah-ov{position:absolute;inset:0;pointer-events:auto;display:flex;align-items:center;justify-content:center;overflow:auto;
 padding:var(--st) var(--sr) var(--sb) var(--sl);
 background:radial-gradient(ellipse at 20% 0%,rgba(225,6,0,.28),transparent 55%),linear-gradient(160deg,rgba(6,7,12,.9),rgba(14,16,24,.82));
 animation:ah-fade .2s ease-out}
.ah-card{width:min(960px,100%);margin:auto}
.ah-title{margin:0;font-size:clamp(44px,14vmin,128px);font-weight:900;line-height:.9;letter-spacing:-.02em}
.ah-title span{color:var(--apexred)}
.ah-sub{margin:.3em 0 1em;font-size:calc(var(--fs)*1.05);letter-spacing:.3em;opacity:.85}
.ah-btn{pointer-events:auto;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-height:48px;min-width:12em;
 padding:.45em 2em;border:0;border-radius:2px;cursor:pointer;font:inherit;font-size:calc(var(--fs)*1.15);font-weight:900;font-style:italic;
 text-transform:uppercase;letter-spacing:.06em;color:#fff;background:var(--apexred);clip-path:polygon(8% 0,100% 0,92% 100%,0 100%);
 transition:transform .06s ease-out,filter .1s}
.ah-btn small{font-size:var(--fl);letter-spacing:.2em;opacity:.85;font-weight:700}
.ah-btn:hover{filter:brightness(1.15)}
.ah-btn:active{transform:scale(.96)}
.ah-btn:focus{outline:none}
.ah-btn:focus-visible{filter:brightness(1.2);box-shadow:inset 0 0 0 3px #fff}
.ah-btn.alt{background:#2a2d36}
.ah-ctl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:calc(var(--fs)*.8);margin:1.2em 0 .8em}
.ah-ctl section{background:rgba(255,255,255,.06);border-top:3px solid var(--apexred);padding:.5em .7em;border-radius:2px}
.ah-ctl h3{margin:0 0 .4em;font-size:var(--fs);letter-spacing:.14em}
.ah-ctl ul{list-style:none;margin:0;padding:0;font-style:normal;font-weight:600;text-transform:none}
.ah-ctl li{display:flex;justify-content:space-between;gap:.6em;padding:.1em 0}
.ah-key{font-weight:800;white-space:nowrap}
.ah-tip{font-style:normal;font-weight:600;text-transform:none;opacity:.85;margin:0}
.ah-tip b{color:#ff6b62;text-transform:uppercase;font-style:italic}
.ah-center{text-align:center}
.ah-stack{display:flex;flex-direction:column;align-items:center;gap:12px;margin-top:1em}
.ah-ptitle{margin:0;font-size:clamp(36px,11vmin,96px);font-weight:900}
.ah-hint{font-size:var(--fl);letter-spacing:.18em;opacity:.7;margin-top:1em}
.ah-rt{margin:0;font-size:clamp(24px,6vmin,48px);font-weight:900}
.ah-rs{margin:.2em 0 .7em;letter-spacing:.12em;opacity:.9}
.ah-tbl{width:100%;border-collapse:collapse;background:var(--plate)}
.ah-tbl th{font-size:var(--fl);letter-spacing:.14em;text-align:left;padding:.4em .6em;background:var(--apexred)}
.ah-tbl td{padding:.25em .6em;border-bottom:1px solid rgba(255,255,255,.07);white-space:nowrap}
.ah-tbl td.n{text-align:right}
.ah-tbl .st{display:inline-block;width:4px;height:1em;vertical-align:-.12em;margin-right:.5em;background:var(--tc,#888);box-shadow:0 0 0 1px rgba(255,255,255,.25)}
.ah-tbl tr.me td{background:#fff;color:#111;text-shadow:none}
.ah-tbl td.pu{color:var(--purple)}
.ah-tbl tr.me td.pu{color:#7a12c8}

@keyframes ah-in{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:none}}
@keyframes ah-fade{from{opacity:0}to{opacity:1}}
@keyframes ah-pulse{0%,100%{opacity:1}50%{opacity:.72}}
.ah.ah-paused *{animation-play-state:paused!important}

/* touch: clear the kit's driving buttons */
@media (hover:none) and (pointer:coarse){
 .ah{--mmh:clamp(90px,26vmin,150px)}
 .ah-tr{top:calc(var(--st) + 62px)}
 .ah-mm{top:var(--st);bottom:auto;left:calc(var(--sl) + var(--fs)*11.4 + 8px)}
 .ah-fps{top:calc(var(--st) + var(--mmh) + 6px);bottom:auto;left:calc(var(--sl) + var(--fs)*11.4 + 8px)}
 .ah-mute{top:calc(var(--st) + var(--mmh) + 6px + 1.7em);bottom:auto;left:calc(var(--sl) + var(--fs)*11.4 + 8px)}
 .ah-dash{width:clamp(170px,calc(100vw - 500px),360px)}
 .ah-dm{grid-template-columns:1fr auto}
 .ah-bar{display:none}
}
/* short viewports (phone landscape with browser bars): minimap moves beside the tower */
@media (max-height:420px){
 .ah{--mmh:clamp(90px,26vmin,150px)}
 .ah-bn{top:27%}
 .ah-ww{top:48%}
 .ah-mm{top:var(--st);bottom:auto;left:calc(var(--sl) + var(--fs)*11.4 + 8px)}
 .ah-fps{top:calc(var(--st) + var(--mmh) + 6px);bottom:auto;left:calc(var(--sl) + var(--fs)*11.4 + 8px)}
 .ah-mute{top:calc(var(--st) + var(--mmh) + 6px + 1.7em);bottom:auto;left:calc(var(--sl) + var(--fs)*11.4 + 8px)}
}
@media (max-height:500px){
 .ah-sub{margin:.2em 0 .6em}
 .ah-ctl{margin:.7em 0 .5em}
 .ah-tbl td{padding:.15em .5em}
}
@media (max-width:700px){.ah-tbl .tm{display:none}}
@media (prefers-reduced-motion:reduce){
 .ah,.ah *{transition:none!important;animation:none!important}
}
`;
