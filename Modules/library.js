/*export*/ let message = "ES6 Modules";
/*
export function user(name){
    console.log(`Hello ${name}`);
}
*/

/*export*/ function user(name){
    return `Hello ${name}`;
}

// for class

/*export*/ class test{
    constructor(){
        console.log("constructor method");
    }
}

/*  for shortcut  */
export {message, user, test };