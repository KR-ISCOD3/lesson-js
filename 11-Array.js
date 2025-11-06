// Array is specail variable that can
// store multiple value on one variable

// id = 1
// id2 = 2
// id3 = 3

// id = [1,2,3]

const arr = new Array(1,2,3,4,5)

console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);

// console.table(arr)

const data = [1,'Apple',4.6,null,undefined]
console.table(data);

const price = [1.3,5.4,9.0];

// loop
console.log(price[0]);
console.log(price[1]);
console.log(price[2]);

// 
for(let i = 0; i < price.length; i++){
    console.log('price: ',price[i]);
}

// array 2 dimason
// 2d
const seat = [
    [1,2,3], // 0
    [4,5,6], // 1
    [7,8,9], // 2
//   0 1 2
]
/**   _ _
 *   |_|_| r
 *   |_|_| r
 *   |_|_| r
 *    c c
 */

console.log(seat[0][2]);
console.log(seat[1][1]);
console.log(seat[2][1]);

const threeD = [
    [ 
        [1,2,3], // 0
        
        [4,5,6]  // 1
      // 0 1 2

    ], // 0

    [ 
        [31,22,333], // 0, 

        [48,512,316] // 1
    //    0   1   2
    ]  // 1
]

console.log(threeD[1][1][1])

const orderpirce = [
    1.5,  // 0
    2.0,  // 1 
    4.5,  // 2
    10.8, // 3
    11.2
]

let total = 0
for(let i=0 ; i < orderpirce.length;i++){
    total = total + orderpirce[i];
//  total = 18.8
//  total += orderpirce[i] // short cut
}
console.log('Total: $'+total);

// Bakong key generate QR
// ABA request key from bank
// AC request key from bank

