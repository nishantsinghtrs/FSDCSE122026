//console.log("hey...using JS development environment")
//console.log("using JS")

// var a = 34;
// if (a<10){
//    var a=40;
//     console.log("Hi a inside the block:" + a);
// }
// console.log("hey... a is outside the block:" + a);

// function sum(a,b){
//     return a+b;
// }
// console.log(sum(230,30));

// const sum = (a,b) =>{return a+b};
// console.log(sum(12,30));

// const data=function(msg){
//     return "Hello,I am using JS"+msg;
// }
// console.log(data("and Node"));

// // IIFE
// (()=>{console.log("Hey..using and calling IIFE")})();


// callback

// 
function login(msg,error){
    if(error){
        console.log("Error: "+error);
    }
    else{
        console.log(msg)
    }
    
}

function loginHandler(username,password,clbk){
    if(username=="ptomer40" && password=="12345"){
        clbk("Login Success",null);
    }
    else{
        clbk(null,"username or password is incorrect");
    }
}
loginHandler("ptomer40","12345",login); 