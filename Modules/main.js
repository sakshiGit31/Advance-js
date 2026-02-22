import { message, user as us, test } from "./library.js";
 console.log(message);
//document.body.innerHTML = message;

//for  console.log(`Hello ${name}`);
//user("sakshi bharti");

/* for return */
console.log(us("sakshi bharti"));

// for class

let a = new test();


/*

FOR SHORTCUT

import * as yahoo from "./library.js"

* ka mtlb hain ki library wali file ke andar jo bhi variables hain jitne bhi functions hain, jitne bhi classes hain sare ki sare iss wali file ke andar include/import ho chuka hain aur usko jb bhi use krna hain toh yahoo wale word ko use krege.

console.log(yahoo.message);


console.log(yahoo.user("sakshi bharti"));


let a = new yahoo.test();
*/