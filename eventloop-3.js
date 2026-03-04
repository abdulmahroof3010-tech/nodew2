const fs=require("fs")

setImmediate (()=>console.log("set immediate")); 


setTimeout(()=> console.log("Timeer expired"),0);

Promise.resolve().then(()=>console.log("Promise"))

fs.readFile("./file.txt","utf8", ()=>{
    
setTimeout(()=> console.log("2 Timeer "),0);

process.nextTick(()=>console.log("2 nd nextTick"));

setImmediate (()=>console.log("2nd  set immediate")); 


     console.log("file reading cb"); 
    })


process.nextTick(()=>console.log("process.nextTick"))


 console.log("last line of the file.")
