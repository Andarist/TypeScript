// @strict: true
// @noEmit: true

// https://github.com/microsoft/TypeScript/issues/61041

export const test1 = <X,>(g: <A>(x: X) => X) => g<string>;
export const output1 = test1<number>((y: number) => 1);
output1(1);

export function test2<X>(g: <A>(x: X) => X) {
  return g<string>;
}
export const output2 = test2<number>((y: number) => 1);
output2(1);

export const test3 = <X,>(g: <A>() => (x: X) => X) => g<string>();
export const output3 = test3<number>(() => (y: number) => 1);
output3(1);

export function test4<X>(g: <A>() => (x: X) => X) {
  return g<string>();
}
export const output4 = test4<number>(() => (y: number) => 1);
output4(1);

export declare function test5<X>(g: <A>(x: X) => X): typeof g<string>;
export const output5 = test5<number>((y: number) => 1);
output5(1);

export const test6 = <X,>(g: <A>(x: X) => X) => g<X>;
export const output6 = test6<number>((y: number) => 1);
output6(1);

export const test7 = <X,>(o: { g: <A>(x: X) => X }) => o.g<string>;
export const output7 = test7<number>({ g: (y: number) => 1 });
output7(1);

export const test8 = <X,>(g: <A>(x: X) => X) => (g)<string>;
export const output8 = test8<number>((y: number) => 1);
output8(1);

export const test9 = <X,>(o: { g: <A>(x: X) => X }) => o["g"]<string>;
export const output9 = test9<number>({ g: (y: number) => 1 });
output9(1);

export const test10 = <X,>(g: <A>(x: X) => X) => () => g<string>;
export const output10 = test10<number>((y: number) => 1);
output10()(1);

declare function outer<A>(x: A): A;
export const test11 = <X,>(x: X) => outer<X>;
export const output11 = test11<number>(1);
output11(1);

class K<T> {
  g!: <A>(x: T) => T;
  n = () => this.g<string>;
  m(x = this.g<string>): void {}
}
declare const k: K<number>;
k.n()(1);
k.m((y: number) => 1);

export const test12 = <T,>(Base: new () => { v: T }) => ({ m(x = new (class extends Base {})()): void {} });
export const output12 = test12<number>(class { v = 1 }).m;
declare const p: NonNullable<Parameters<typeof output12>[0]>;
p.v;
