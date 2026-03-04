const fs=require("fs")

const a =100; 

setImmediate (()=>console.log("set immediate")); 

Promise.resolve().then(()=>console.log("Promise"))

fs.readFile("./file.txt","utf8", ()=>{
     console.log("file reading cb"); 
    })

setTimeout(()=> console.log("Timeer expired"),0);

process.nextTick(()=>console.log("process.nextTick"))

function printA(){ console.log("a=",a) } 
printA();
 console.log("last line of the file.") 