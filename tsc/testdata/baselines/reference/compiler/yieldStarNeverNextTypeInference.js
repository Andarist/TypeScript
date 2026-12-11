//// [tests/cases/compiler/yieldStarNeverNextTypeInference.ts] ////

//// [yieldStarNeverNextTypeInference.ts]
export function* g1(it: Iterable<number, void, never>) {
  yield* it;
}

export function* g2(it: Iterable<number, void, string> | Iterable<number, void, number>) {
  yield* it;
}

export async function* g3(it: AsyncIterable<number, void, never>) {
  yield* it;
}

export function* g4(it: Iterable<number, void, never>): Generator<number, void, never> {
  yield* it;
}

export function* g5(it: Iterable<number, void, never>): Generator<number, void, string> {
  yield* it; // error
}




//// [yieldStarNeverNextTypeInference.d.ts]
export declare function g1(it: Iterable<number, void, never>): Generator<number, void, never>;
export declare function g2(it: Iterable<number, void, string> | Iterable<number, void, number>): Generator<number, void, never>;
export declare function g3(it: AsyncIterable<number, void, never>): AsyncGenerator<number, void, never>;
export declare function g4(it: Iterable<number, void, never>): Generator<number, void, never>;
export declare function g5(it: Iterable<number, void, never>): Generator<number, void, string>;
