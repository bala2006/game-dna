/**
 * Fixed-timestep accumulator. The simulation always advances in identical steps, whatever
 * the display refresh rate (60, 120, 144 Hz...). The returned alpha (0..1) is used to
 * interpolate the rendered pose between the last two steps.
 */
export class FixedStepper {
  private acc = 0;

  constructor(
    readonly step: number,
    /** Longest frame we try to catch up on (after a stall or a background tab). */
    readonly maxFrame = 0.25,
  ) {}

  advance(frameSeconds: number, run: (dt: number) => void): number {
    const frame = Math.min(Math.max(0, frameSeconds), this.maxFrame);
    this.acc += frame;
    // Tolerance keeps exact multiples (e.g. 1/60 at 120 Hz) from losing a step to rounding.
    while (this.acc >= this.step - 1e-9) {
      run(this.step);
      this.acc -= this.step;
    }
    if (this.acc < 0) this.acc = 0;
    return this.acc / this.step;
  }

  reset(): void {
    this.acc = 0;
  }
}
