type Options = { canvas: HTMLCanvasElement; palette: string[]; direction?: string; bandTight?: number; swellAmount?: number };
export const ACCENTS = { red: '#ff6b6b', orange: '#ffac66', yellow: '#ffe27a', green: '#8ad9a1', cyan: '#7bd9ed', blue: '#8da9f7', purple: '#bb8ef0' };
export const accentChain = (colors: string[]) => colors;
export function createShader(options: Options) {
  let frame = 0;
  let resolve: (() => void) | undefined;
  return {
    options,
    play(duration: number) {
      const start = performance.now();
      const canvas = options.canvas;
      const context = canvas.getContext('2d');
      const done = new Promise<void>(r => { resolve = r; });
      const draw = (now: number) => {
        if (!context) { resolve?.(); return; }
        const rect = canvas.getBoundingClientRect();
        canvas.width = Math.max(1, rect.width * devicePixelRatio);
        canvas.height = Math.max(1, rect.height * devicePixelRatio);
        const progress = Math.min(1, (now - start) / duration);
        const x = (progress * 1.8 - .4) * canvas.width;
        const gradient = context.createLinearGradient(x - canvas.width / 2, 0, x + canvas.width / 2, canvas.height);
        options.palette.forEach((color, i) => gradient.addColorStop(i / (options.palette.length - 1), color));
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.globalAlpha = Math.sin(progress * Math.PI) * .3;
        context.fillStyle = gradient;
        context.fillRect(0, 0, canvas.width, canvas.height);
        if (progress < 1) frame = requestAnimationFrame(draw); else resolve?.();
      };
      frame = requestAnimationFrame(draw);
      return { done };
    },
    destroy() { cancelAnimationFrame(frame); resolve?.(); options.canvas.getContext('2d')?.clearRect(0, 0, options.canvas.width, options.canvas.height); },
  };
}
export function playSweep(shader: ReturnType<typeof createShader>, options: { sweepMs: number; outroMs: number; palette: string[]; direction: string; peakAlpha: number; bandTight: number; brightness: number; swellAmount: number; waveSpeed: number; easing: string }) {
  return shader.play(options.sweepMs + options.outroMs);
}
