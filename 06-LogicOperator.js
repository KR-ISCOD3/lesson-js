//   || OR
//   && AND
//   !  NOT

// OR
// T or F = T
// T or T = T
// F or T = T
// F or F = F

// other
// male or female = F

// 0123123
// username or email = F

//          0        0      = 1
let or = ( 1 < 1 || 1==='1' );
console.log(or);

let input = "other"
let gender = ( input == "male" || input == "female" );
console.log(gender);

// AND
// T and F = F
// T and T = T
// F and T = F
// F and F = F

// pass and email =  0
// name and email =  1

let pass = "123"
let email = "example@gmail.com"

let login = ( pass == "123" && email == "example@gmail.com" );
console.log(login);


let isAdmin = !false; // false
console.log(isAdmin);

let toggle = true; 
console.log(!toggle);

