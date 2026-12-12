// @strict: true
// @noEmit: true

// Checking this used to take time exponential in the number of 'if' statements in the 'finally' block.

declare const flags: boolean[];
declare function cleanup(index: number): void;

function f(kind: "a" | "b"): number {
    try {
        switch (kind) {
            case "a":
                return 1;
            case "b":
                return 2;
        }
    }
    finally {
        if (flags[0]) cleanup(0);
        if (flags[1]) cleanup(1);
        if (flags[2]) cleanup(2);
        if (flags[3]) cleanup(3);
        if (flags[4]) cleanup(4);
        if (flags[5]) cleanup(5);
        if (flags[6]) cleanup(6);
        if (flags[7]) cleanup(7);
        if (flags[8]) cleanup(8);
        if (flags[9]) cleanup(9);
        if (flags[10]) cleanup(10);
        if (flags[11]) cleanup(11);
        if (flags[12]) cleanup(12);
        if (flags[13]) cleanup(13);
        if (flags[14]) cleanup(14);
        if (flags[15]) cleanup(15);
        if (flags[16]) cleanup(16);
        if (flags[17]) cleanup(17);
        if (flags[18]) cleanup(18);
        if (flags[19]) cleanup(19);
        if (flags[20]) cleanup(20);
        if (flags[21]) cleanup(21);
        if (flags[22]) cleanup(22);
        if (flags[23]) cleanup(23);
        if (flags[24]) cleanup(24);
        if (flags[25]) cleanup(25);
        if (flags[26]) cleanup(26);
        if (flags[27]) cleanup(27);
        if (flags[28]) cleanup(28);
        if (flags[29]) cleanup(29);
        if (flags[30]) cleanup(30);
        if (flags[31]) cleanup(31);
        if (flags[32]) cleanup(32);
        if (flags[33]) cleanup(33);
        if (flags[34]) cleanup(34);
        if (flags[35]) cleanup(35);
        if (flags[36]) cleanup(36);
        if (flags[37]) cleanup(37);
        if (flags[38]) cleanup(38);
        if (flags[39]) cleanup(39);
    }
}
