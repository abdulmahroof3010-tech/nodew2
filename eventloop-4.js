const fs=require("fs")
 setImmediate (()=>console.log("set immediate")); 

setTimeout(()=>console.log("Timer expried"))

Promise.resolve().then(()=>{
    process.nextTick(()=>console.log("22inner nextTick"));
    
    console.log("promise")})

fs.readFile("./file.txt","utf8", ()=>{ console.log("file reading cb"); })

process.nextTick(()=>{
    process.nextTick(()=>console.log("inner nextTick"));
    
    console.log("nextTick")
})


 console.log("last line of the file.")