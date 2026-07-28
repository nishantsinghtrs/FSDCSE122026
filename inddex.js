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
// function login(msg,error){
//     if(error){
//         console.log("Error: "+error);
//     }
//     else{
//         console.log(msg)
//     }
    
// }

// function loginHandler(username,password,clbk){
//     if(username=="ptomer40" && password=="12345"){
//         clbk("Login Success",null);
//     }
//     else{
//         clbk(null,"username or password is incorrect");
//     }
// }
// loginHandler("ptomer40","12345",login); 


// console.log("one")
// for(i=1;i<100;i++){
// console.log("two")
// }
// console.log("Three")


// setTimeout(()=>{
//     console.log("one")
//     setTimeout(()=>{
//         console.log("two")
//         setTimeout(()=>{
//             console.log("three")
//             setTimeout(()=>{
//                 console.log("four")
//                 setTimeout(()=>{
//                 console.log("five")
//                 },1000)
//             },1000)
//         },1000)
//     },1000)
// },1000)

const mypromise=new Promise((resolve ,reject)=>{
    const username="ptomer40";
    const password="123456";
    if(username=="ptomer40" && password=="123456"){

        resolve("success");
    }else{
        reject("username or password incorrect");
    }
})



const myPromise = new Promise((resolve, reject) => {
    const username = "ptomer40";
    const password = "1234";

    if (username === "ptomer40" && password === "1234") {
        resolve("Login successful");
    } else {
        reject("Username or password is incorrect");
    }
});

const profilePromise = new Promise((resolve) => {
    resolve("Profile loaded");
});

myPromise
    .then((message) => {
        console.log(message);
        return profilePromise;   // Return another Promise
    })
    .then((profile) => {
        console.log(profile);
    })
    .catch((error) => {
        console.log(error);
    });
    

// mypromise.then((msg)=>{
//     console.log(msg)
// }).catch((msg)=>{
//     console.log(msg)
// }).finally(()=>{
//     console.log("All done")
// })

async function handleData(){
    try{
        const msg=await mypromise;
        console.log(msg)
    }catch(err){
        console.log(err)
    }
    finally{
        console.log("All done ")
    }
}

handleData();