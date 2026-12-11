// @target: esnext
// @strict: true
// @noEmit: true

function* g1(): Generator<number, void, string> | Generator<number, void, number> {
  const v = yield 1;
  v.toString();
  const s: string = v; // error
}

declare const acceptsBoth: Iterable<number, void, string | number>;
declare const acceptsString: Iterable<number, void, string>;

function* g2(): Generator<number, void, string> | Generator<number, void, number> {
  yield* acceptsBoth;
  yield* acceptsString; // error
}

async function* g3(): AsyncGenerator<number, void, string> | AsyncGenerator<number, void, number> {
  const v = yield 1;
  v.toString();
}

declare const gen: Generator<number, void, string> | Generator<number, void, number>;
gen.next("a"); // error
for (const x of gen) {} // error

function* g4(): Iterator<number, void, string> | Iterator<number, void, number> {
  const v = yield 1;
  v.toString();
}
