"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let y = 10; //compile time
console.log(typeof (y));
y = 20;
console.log(typeof (y));
console.log(y);
let a = 'RCV';
console.log(a);
a = 'Academy';
console.log(a);
let isValid = true;
let country = null;
let city = undefined;
//any
let c = "RCV";
console.log(c);
c = 20;
console.log(c);
c = true;
console.log(c);
let arr1 = [1, 3, 4, 5];
let arr2 = ["apple", "mango"];
console.log(arr1[3]);
console.log(arr2[1]);
function add1(x, y) {
    return (x + y);
}
console.log(add1(5, 6));
let person1 = {
    name: "RCV Academy",
    address: "test",
    code: 20
};
console.log(person1.name);
//class
class Addition1 {
    x;
    y;
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
    add() {
        return this.x + this.y;
    }
}
let sum2 = new Addition1(10, 20);
console.log(sum2.add());
//# sourceMappingURL=02tsbasics.js.map