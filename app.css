// ES2025 + MooTools 1.6.0 View & Telemetry Bridge
class DiscHudController {
  #stage = $('mt-stage-800');
  #fx = new Fx.Morph(this.#stage, { duration: 280, transition: Fx.Transitions.Quad.easeOut });

  async swapPanel(renderFn) {
    await new Promise(resolve => {
      this.#fx.start({ opacity: 0.15 }).chain(resolve);
    });
    renderFn(this.#stage);
    this.#fx.start({ opacity: 1 });
  }
}
