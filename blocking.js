const crypto=require("crypto")


console.log("Hello World")

let a =1078698;
let b=20986;

console.log("=========")
crypto.pbkdf2Sync("password","salt",5000000,50,"sha512")
console.log("First key is Generated");

setTimeout(()=>{
    console.log("call me right now     ");//ASAP

},0)//it will call only be called once call stack of main thread is empty


crypto.pbkdf2("password","salt",5000000,50,"sha512",(err,key)=>{
    console.log("Second key is generated");
})

function multipulyfn(x,y){
    const result=a*b;
    return result;
}

let c=multipulyfn(a,b);
console.log("Multiplication result is :", c)




