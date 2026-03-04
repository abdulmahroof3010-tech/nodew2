// one module into another 
require("./xyz.js")
// const {x,calcSum}=require("./caculate/sum.js")

// const {caculateMultiply}=require("./caculate/multiplyi.js")

const {caculateMultiply,calcSum,x}=require("./caculate")

 let name="mahroof";
let a=10;
let b=20;
console.log(name);
console.log(a+b)  

calcSum(a,b)
caculateMultiply(a,b)

// let x=100;

console.log(x); 