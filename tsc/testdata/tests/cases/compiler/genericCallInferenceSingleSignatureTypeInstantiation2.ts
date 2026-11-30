// @strict: true
// @noEmit: true
// @target: esnext

type Member<T, K> = K extends keyof T ? T[K] : never
type Traverse<T, P extends unknown[] = []> = { [K in keyof T]: T[K] extends Function ? [K, { path: [...P, K], fn: T[K] }] : Traverse<T[K], [...P, K]> }[keyof T];
type Flatten<T> = Traverse<T> extends infer T extends [string, unknown] ? { [K in T[0]]: Extract<T, [K, unknown]>[1] } : never;
type Simplify<T> = { -readonly [K in keyof T]: T[K]; } & {};

type Result<T extends { data: unknown }> = {
    [K in keyof T['data']]: T['data'][K] extends { path: [infer A, infer B]; } ? (Member<(T & { tags: { type: A; name: B; }; })['data'][K], 'fn'>) : never;
} & {}
declare const Flatten: <T>(o: T) => Flatten<T>
class Base {
    tags: unknown
    data: unknown
    result!: Result<this>
    $<A extends unknown[], R>(fn: (...args: A) => R) { return null as never as (...args: A) => Simplify<this['tags'] & R> }
}
const { result } = new class extends Base {
    data = Flatten({
        fruits: {
            apple: this.$(<T extends string>(color: T) => ({ color })),
            orange: this.$(<T extends string>(color: T) => ({ color })),
        },
        animals: {
            cat: this.$(<T extends string, A extends number>(color: T, age: A) => ({ color, age })),
            dog: this.$(<T extends string, A extends number>(color: T, age: A) => ({ color, age })),
        }
    })
}
const output = result.apple('red')
