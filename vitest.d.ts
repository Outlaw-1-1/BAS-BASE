declare module 'vitest' {
  export function describe(name: string, fn: () => void): void;
  export function it(name: string, fn: () => void): void;
  export function expect(value: unknown): {
    toContain(value: unknown): void;
    toHaveLength(value: number): void;
    toEqual(value: unknown): void;
    toHaveProperty(value: string): void;
    toBe(value: unknown): void;
    toBeTruthy(): void;
    toThrow(match?: RegExp): void;
  };
}
