// @strict: true
// @noEmit: true

class Base {
    clone(): this { return this }
    self = this
}
class Item1 extends Base { readonly kind = 1; put(other: this) { other.only1() } only1() {} }
class Item2 extends Base { readonly kind = 2; put(other: this) { other.only2() } only2() {} }
type Item = Item1 | Item2

function f<T extends Item>(item: T, box: { item: T }, maybe: T | undefined) {
    const clone: T = item.clone()
    const parenthesized: T = (item).clone()
    const element: T = item["clone"]()
    const nested: T = box.item.clone()
    const self: T = item.self
    const optional: T | undefined = maybe?.clone()
    if (item.kind === 1) {
        const refinedClone = item.clone()
        const refinedSelf = item.self
        const kind: 1 = item.kind
    }
}

function pair<T extends Item>(x: T, y: T) {
    x.put(y) // error
    ;(x).put(y) // error
}
