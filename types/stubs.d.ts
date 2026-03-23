declare module 'next' {
  export interface Metadata {
    title?: string;
    description?: string;
  }

  export type NextConfig = Record<string, unknown>;
}

declare module 'zod' {
  export const z: any;
}

declare module 'vitest/config' {
  export function defineConfig(config: unknown): unknown;
}

declare module 'react' {
  export type ReactNode = unknown;
  export namespace JSX {
    export type Element = unknown;
    export interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

declare namespace React {
  type ReactNode = unknown;
  namespace JSX {
    type Element = unknown;
  }
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}
