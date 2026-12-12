// @strict: true
// @noEmit: true

declare function fail(): never;

function f(): number {
    try {
        fail();
    }
    finally {
        let x = 0;
        switch (x) {
        }
    }
}
