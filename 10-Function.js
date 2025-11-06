/**
 * 
 * Function devide to two type
 * 
 * user define : is function that user create and call to use
 * built-in function : is function that already have in langauge eg. strlen()...
 * 
 * non-return function : is a function that not return value to outside
 * return function : is a function that can return value that already calculate to outside
 * 
 * has parameter
 * none parameter
 * 
 */

// user define
// non-return function
// non parameter
function Greet(){
   console.log('hello world')
}

// user define
// non-return function
// has parameter
function Name(name){
   console.log(name)
}

Greet()
Greet()
Greet()
Name('Sok Sav')
Name('Sok')
Name('Hi')

function Sum(){
    return 3+4;
}

function Minus(a,b){
    return a-b;
}
console.log(Sum());
console.log(Minus(10,3));

function User(id,name){
    return {id,name}
}
console.log(User(1,'Sok'));


function Hello(){
    console.log('Hello bro')
}
function Hello(){
    console.log('Hello Sok')
}
Hello()

// arrow function
// const ArrowHello = () =>{
//     console.log('Hello bro')
// }
// const ArrowHello = () =>{
//     console.log('Hello bro')
// }
// ArrowHello()


/**
 * 
 * create function that show code,item,price,qty (non-return function no parameter)
 * create function that show code,item,price,qty (non-return function has parameter)
 * 
 * create return function caculate find total = price * qty (return function has paremter)
 * 
 */