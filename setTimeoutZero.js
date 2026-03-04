console.log("Hello World")

let a =1078698;
let b=20986;

// the callback will only be pushed to call stack in v8 once the call stack is empty
setTimeout(()=>{
    console.log("call me right now     ");

},0   )



setTimeout(()=>{ 
    console.log("call me after 3 seconds   ");

},3000)

function multipulyfn(x,y){
    const result=a*b;
    return result;
}

let c=multipulyfn(a,b);
console.log("Multiplication result is :", c)