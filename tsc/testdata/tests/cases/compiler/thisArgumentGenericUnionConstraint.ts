// @strict: true
// @noEmit: true

class Base {
    test<T extends Item>(this: T) { return this }
    gen1<U extends Item1>(this: U) { return this }
    only1(this: Item1) {}
    clone(): this { return this }
    self = this
}
class Item1 extends Base { readonly kind = 1 }
class Item2 extends Base { readonly kind = 2 }
type Item = Item1 | Item2

function f<T extends Item, U extends Item>(item: T, box: { item: T }, maybe: T | undefined) {
    const explicit: T = item.test<T>()
    const inferred = item.test()
    const optional = maybe?.test<T>()
    const nested: T = box.item.test<T>()
    item.only1() // error
    item.test<Item2>() // error
    item.test<U>() // error
    if (item.kind === 1) {
        item.only1()
        const refined = item.test()
        const refinedExplicit: T = item.test<T>()
        const generic1 = item.gen1()
    }
}

function g<T extends Item>(item: T, box: { item: T }) {
    const clone: T = item.clone()
    const parenthesized: T = (item).clone()
    const nested: T = box.item.clone()
    const self: T = item.self
    if (item.kind === 1) {
        const refinedClone = item.clone()
        const refinedSelf = item.self
    }
}
