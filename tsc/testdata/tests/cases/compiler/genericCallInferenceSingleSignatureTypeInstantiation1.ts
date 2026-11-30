// @strict: true
// @noEmit: true

// Inherited methods called through `this` must have the receiver's `this` type substituted
declare class Base { f<A>(fn: (a: A) => void): (a: A) => this }
class C extends Base {
    c = 1;
    m() { return this.f(<T>(x: T) => {}) }
}
class D extends C { d = 1 }
const c1 = new C().m();
const c2 = c1(1);
const d1 = new D().m();
const d2 = d1(1);

// Type parameters of a generic class
declare class Box<X> { f<A>(fn: (a: A) => void): (a: A) => X }
function g1<X>(b: Box<X>) { return b.f(<T>(x: T) => {}) }
const g1s = g1(null! as Box<string>);
const g1s2 = g1s(1);
const g1n = g1(null! as Box<number>);
const g1n2 = g1n(1);

// Type parameters of a generic interface and type literal
interface IBox<X> { f<A>(fn: (a: A) => void): (a: A) => X }
function g2<X>(b: IBox<X>) { return b.f(<T>(x: T) => {}) }
const g2s = g2(null! as IBox<string>);
const g2s2 = g2s(1);
type LBox<X> = { f<A>(fn: (a: A) => void): (a: A) => X }
function g3<X>(b: LBox<X>) { return b.f(<T>(x: T) => {}) }
const g3s = g3(null! as LBox<string>);
const g3s2 = g3s(1);

// Return type written through a type alias
type Fn<P, R> = (a: P) => R;
declare function f4<A, X>(fn: (a: A) => void, x: X): Fn<A, X>;
function g4<X>(x: X) { return f4(<T>(x: T) => {}, x) }
const g4s = g4("");
const g4s2 = g4s(1);
const g4n = g4(1);
const g4n2 = g4n(1);

// Two levels of generic functions
declare function f5<A, B>(fn: (a: A) => void, b: B): (a: A) => B;
function g5<X>(x: X) { return f5(<T>(x: T) => {}, x) }
function h5<Y>(y: Y) { return g5(y) }
const h5s = h5("");
const h5s2 = h5s(1);
const h5n = h5(1);
const h5n2 = h5n(1);

// Construct signatures
interface Ctor<P, R> { new (a: P): R }
declare function f6<A, X>(fn: (a: A) => void, x: X): Ctor<A, X>;
function g6<X>(x: X) { return f6(<T>(x: T) => {}, x) }
const g6s = g6("");
const g6s2 = new g6s(1);
const g6n = g6(1);
const g6n2 = new g6n(1);

// The receiver's type arguments must not be applied twice
class K<B> {
    f<A>(fn: (a: A) => void): (a: A) => B { return null! }
    m(other: K<B[]>) { return other.f(<T>(x: T) => {}) }
}
const ks = new K<string>().m(null!);
const ks2 = ks(1);
const kn = new K<number>().m(null!);
const kn2 = kn(1);
