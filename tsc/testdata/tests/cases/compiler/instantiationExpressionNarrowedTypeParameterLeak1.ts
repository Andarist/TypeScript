// @strict: true
// @noEmit: true

// Outer variables can be narrowed within the type parameter's scope to types that reference it

declare let g: unknown;

const f1 = <X,>(isG: (v: unknown) => v is <A>(x: X) => X) => isG(g) ? g<string> : undefined;
f1<number>((v): v is <A>(x: number) => number => true)!(1);

declare let box: unknown;
declare function hasG<T>(b: unknown, x: T): b is { g: <A>(x: T) => T };
const f2 = <X,>(x: X) => hasG(box, x) ? box.g<string> : undefined;
const n: number = f2(1)!(1);

let auto;
const f3 = <X,>(h: <A>(x: X) => X) => (auto = h, auto<string>);
f3<number>((y: number) => 1)(1);

const f4 = <X,>(assertG: (v: unknown) => asserts v is <A>(x: X) => X) => (assertG(g), g<string>);
f4<number>((v) => {})(1);

declare const c: unknown;
const f5 = <X,>(isG: (v: unknown) => v is <A>(x: X) => X) => isG(c) ? () => c<string> : undefined;
f5<number>((v): v is <A>(x: number) => number => true)!()(1);

const f6 = <X,>(isG: (v: unknown) => v is <A>(x: X) => X) => isG(g) ? (null! as typeof g<string>) : undefined;
f6<number>((v): v is <A>(x: number) => number => true)!(1);
