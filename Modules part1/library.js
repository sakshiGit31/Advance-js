export default function(){
    console.log("Hello");
}

let message = "ES6 Modules";

function user(name){
    return `Hello ${name}`;
}
export{message, user};