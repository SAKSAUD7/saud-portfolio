// Minimal typings for liquid-gl (https://github.com/naughtyduk/liquidGL, MIT).
declare module "liquid-gl" {
  export interface LiquidGLRenderer {
    captureSnapshot(): Promise<unknown>;
  }

  export interface LiquidGLLens {
    destroy(): void;
    setTint(color: string | null): void;
    renderer: LiquidGLRenderer | null;
  }

  export interface LiquidGLOptions {
    target: string;
    snapshot?: string;
    resolution?: number;
    engine?: "auto" | "webgpu" | "webgl2" | "webgl";
    zIndex?: number;
    content?: string | false;
    refraction?: number;
    aberration?: number;
    bevelDepth?: number;
    bevelWidth?: number;
    frost?: number;
    shadow?: boolean;
    specular?: boolean;
    reveal?: "none" | "fade";
    tilt?: boolean;
    tiltFactor?: number;
    tiltEase?: number;
    draggable?: boolean;
    interaction?: "none" | "fluid";
    interactionStrength?: number;
    interactionRadius?: number;
    interactionViscosity?: number;
    magnify?: number;
    tint?: string | null;
    helper?: boolean;
    on?: { init?: (instance: LiquidGLLens) => void };
  }

  type LiquidGLFn = ((options: LiquidGLOptions) => LiquidGLLens | LiquidGLLens[] | undefined) & {
    registerDynamic(elements: string | Element | Element[]): void;
  };

  const liquidGL: LiquidGLFn;
  export default liquidGL;
}
