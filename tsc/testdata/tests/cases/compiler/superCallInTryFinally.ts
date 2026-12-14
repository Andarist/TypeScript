// @strict: true
// @noEmit: true
// @target: esnext

declare const condition: boolean;
declare function cleanup(): void;

class Base {
    p = 1;
}

class A extends Base {
    constructor() {
        try {
            super();
        }
        finally {
            if (condition) cleanup();
            this.p; // error
        }
        this.p; // ok
    }
}

class B extends Base {
    constructor() {
        try {
            super();
        }
        finally {
            if (condition) cleanup();
        }
        this.p; // ok
    }
}

class C extends Base {
    constructor() {
        try {
            cleanup();
        }
        finally {
            if (condition) cleanup();
            super();
            this.p; // ok
        }
        this.p; // ok
    }
}

class D extends Base {
    constructor() {
        try {
            if (condition) super();
        }
        finally {
            if (condition) cleanup();
            this.p; // error
        }
        this.p; // error
    }
}
