// Oject is specail var that can manage all key in it

// const user = {id:1,name:"Messi",age:30} //obj

// console.log(user.id);
// console.log(user.name);
// console.log(user.age);

// console.table(user)

// structure
/**
 * struct User{
 *  int id;
 *  string name;
 *  int age;
 * }
 * 
 * struct User user;
 * cout<<user.id
 * 
 * class User{
 *    public:
 *      int id;
 *      string name;
 *      int age;
 * }
 * 
 * User user
 * 
 * user.id
 */


// const user = {id:1,name:"Sok Pisey"};
// const user1 = {id:2,name:"Sok Pisern"};
// const user2 = {id:3,name:"Sok Pisov"};
// const user3 = {id:4,name:"Sok Pisoy"};

// console.log(user.id,user.name);
// console.log(user1.id,user1.name);
// console.log(user2.id,user2.name);
// console.log(user3.id,user3.name);

// arr + object
const user = [
    {id:1,name:'Sok Pisey'}, // 0
    {id:2,name:'Sok Pisern'}, // 1
    {id:3,name:'Sok Pisov'}, // 2
    {id:4,name:'Sok Pisoy'}, // 3
]

// console.log(user[0].id,user[0].name);
// console.log(user[1].id,user[1].name);
// console.log(user[2].id,user[2].name);
// console.log(user[3].id,user[3].name);

for(let i = 0; i < user.length;i++){
    console.log(user[i].id,user[i].name);
}

/**
 *  
 * create array object 
 * 
 * name products data x5 as object
 * 
 * code,item,price,stock
 * 
 * 
 */