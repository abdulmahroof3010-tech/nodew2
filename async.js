const fs=require("fs");
const https=require("https");

console.log("Hello World ")

let a=1078698;
let b=20986;

https.get("https://dummyjson.com/products/1",(res)=>{
    console.log("Fetched data Successfylly");
});

setTimeout(()=>{
    console.log("setTimeout called after 5 seconds");
},5000);

fs.readFile("./file.txt","utf8",(err,data)=>{
    console.log("File Data :",data)
})

function multipulyfn(x,y){
    const result=a*b;
    return result;
}

let c=multipulyfn(a,b);
console.log("Multiplication result is :", c)