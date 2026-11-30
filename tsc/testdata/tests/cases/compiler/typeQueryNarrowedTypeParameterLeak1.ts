// @strict: true
// @noEmit: true

// Outer variables can be narrowed within the type parameter's scope to types that reference it

declare let g: unknown;

const f1 = <X,>(isG: (v: unknown) => v is <A>(x: X) => X) => isG(g) ? (null! as typeof g<string>) : undefined;
f1<number>((v): v is <A>(x: number) => number => true)!(1);

const f2 = <X,>(isG: (v: unknown) => v is (x: X) => X) => isG(g) ? (null! as { p: typeof g }) : undefined;
f2<number>((v): v is (x: number) => number => true)!.p(1);

declare let box: unknown;
declare function hasG<T>(b: unknown, x: T): b is { g: <A>(x: T) => T };
const f3 = <X,>(x: X) => hasG(box, x) ? (null! as typeof box.g<string>) : undefined;
const n: number = f3(1)!(1);

let auto;
const f4 = <X,>(h: <A>(x: X) => X) => (auto = h, null! as typeof auto<string>);
f4<number>((y: number) => 1)(1);

const f5 = <X,>(assertG: (v: unknown) => asserts v is <A>(x: X) => X) => (assertG(g), null! as typeof g<string>);
f5<number>((v) => {})(1);

declare const c: unknown;
const f6 = <X,>(isG: (v: unknown) => v is <A>(x: X) => X) => isG(c) ? () => null! as typeof c<string> : undefined;
f6<number>((v): v is <A>(x: number) => number => true)!()(1);
