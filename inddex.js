// console.log("Hello, World!");
// console.log("This is a sample JavaScript file.");

// let a = 34;
// if (a>10) {
//     let  a = 40;
//     console.log("a is inside the block: " + a);
// }
// console.log("a is outside the block: " + a);

// function sum(a, b) {
//     return a + b;
// }
// console.log("The sum is: " + sum(230,30));


// const sum = (a, b) => { return a + b };
// console.log("The sum is: " + sum(12,30));

// const data = function(msg){
//     return "hello , i m using js"+ msg;
// }
// console.log(data("and node"));


// (() => {
    // console.log("This is an IIFE (Immediately Invoked Function Expression)");
// })();


// function sum(a, b) {
//     return a + b;
// }

// function sumwithmsg(clbk,msg){
//     const result = clbk(2,6);
//     console.log("hey, your result is: " + result + " and your message is: " + msg);
// }

// sumwithmsg(sum, "Hello, this is a test message!");

// function login(msg,error){
//     if(error){
//         console.log("Error: " + error);
//     }
//     else{
//         console.log("Success: " + msg);
//     }
// }

// function loginhandler(username, password, callback){
//     if(username == "shivam" && password == "12345"){
//         callback("Login successful!", null);
//     }
//     else{
//         callback(null, "Invalid username or password.");
//     }
// }

// // loginhandler("shivam", "12345", login);
// loginhandler("shivam", "wrongpassword", login);

// console.log("one")
// setTimeout(() => {
//     console.log("two")
// }, 10);
// // console.log("two")
// console.log("three")

// setTimeout(() => {
//     console.log("one");
//     setTimeout(() => {
//         console.log("two");
//         setTimeout(() => {
//             console.log("three");
//             setTimeout(() => {
//                 console.log("four");
//                 setTimeout(() => {
//                     console.log("five");
//                     setTimeout(() => {
//                         console.log("six");
//                     }, 1000);
//                 }, 1000);
//             }, 1000);
//         }, 1000);
//     }, 1000);
// }, 1000);


// const mypromise = new Promise((resolve, reject) => {
//     const username = "shivam";
//     const password = "12345";
//     if (username === "shivam" && password === "12345") {
//         resolve("Login successful!");
//     }
//     else {
//         reject("Invalid username or password.");
//     }
// })

// mypromise.then((msg) => {
//     console.log("Success: " + msg);
// }).catch((error) => {
//     console.log("Error: " + error);
// }).finally(() => {
//     console.log("All done");
// });


// const mypromise = new Promise((resolve, reject) => {
//     const number = 4; 
//     if (number % 2 === 0) {
//         resolve("even");
//     }
//     else {
//         reject("odd");
//     }
// })

// mypromise.then((msg) => {
//     console.log("Success: " + msg);
// }).catch((error) => {
//     console.log("Error: " + error);
// }).finally(() => {
//     console.log("All done");
// });

// async function handledata(){
//     try{
//         console.log("Before promise");
//         const q = await mypromise;
//         console.log(q);
//     }
//     catch(err){
//         console.log("Error: " + err);
//     }
//     finally{
//         console.log("All done");
//     }
// }
// handledata();


// const mypromise = new Promise((resolve, reject) => {
//     const username = "shivam";
//     const password = "12345";   
//     if (username === "shivam" && password === "12345") {
//         resolve("Success");
        
//     }   
//     else {
//         reject("Invalid username or password.");
//     }
// })

// // async function handledata(){
// //     try{
// //         console.log("Before promise");
// //         const q = await mypromise;
// //         console.log(q);
// //     }
// //     catch(err){
// //         console.log("Error: " + err);
// //     }finally{
// //         console.log("All done");
// //     }
// // }
// // handledata();
// const orderreceive = new Promise((resolve) => {
//     setTimeout(() => {
//         resolve("Order received");
//     }, 1000);
// });

// async function handledata2(){
//     try{
//         const msg = await mypromise;
//         if(msg == "Success"){
//             const orderstatus = await orderreceive;
//             setTimeout(() => {
//                 console.log("Order received");
                
//             }, 1000);
//         }
//         console.log(msg);
//     }
//     catch(err){
//         console.log("Error: " + err);
//     }
//     finally{
//         console.log("All done");
//     }
// }
// handledata2();

// function orderReceive() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Order received");
//         }, 1000);
//     });
// }

// async function orderHandler() {
//     try {
//         const status = await orderReceive();
//         console.log(status);
//     } catch (err) {
//         console.log(err);
//     } finally {
//         console.log("All done");
//     }
// }

// orderHandler();
// const button = document.getElementById("btn");
// const output = document.getElementById("container");
// console.log(button);
// async function fetchData() {
//     const serverData = await fetch('https://fakestoreapi.com/products');
//               const jsondata = await serverData.json(); 
//     // console.log(jsondata);
//     container.innerHTML = JSON.stringify(`${jsondata}`);
// }
// button.addEventListener("click", fetchData);
// // fetchData();


// const button=document.getElementById('btn');
// const container=document.getElementById('conatiner');
// const loading= document.createElement('div')
// container.appendChild(loading);
// // console.log(button)
// async function fetchData(){
//                 try{
//               // loading.innerHTML="<h2>Loading Data...</h2>";
// const serverData=await fetch('https://fakestoreapi.com/products')
// const jsonData= await serverData.json();
// console.log(jsonData)
//             //container.innerHTML=`${JSON.stringify(jsonData)}`
//             container.innerHTML=`${JSON.stringify(jsonData)}`
        
//         }catch(e){
//             loading.innerHTML='<h2>Loading Error</h2>'
//         }
//         finally{
//             loading.innerHTML=''
//         }

//         }

// button.addEventListener('click',fetchData)

const button = document.getElementById('btn');
const box1 = document.getElementById('box1');

const loading=document.createElement('div');
const container = document.getElementById('box1');
container.appendChild(loading);

console.log(button);
async function fetchData() {
    try {
          loading.innerHTML = `<h2>Loading Data...</h2>`;

        const response = await fetch("https://fakestoreapi.com/products");
        const serverData = await response.json();
        //console.log(serverData);
        //box1.innerHTML = `JSON.stringify(${JSON.stringify(serverData)}); `
        console.log(serverData)
            let table=`<table border="1">
            <tr><td>ITEM_ID</td><td>ITEM_NAME</td><td>ITEM_PRICE</td></tr>
            ${serverData.map(item => `
                <tr>
                <td><img src="${item.image}" width="50" height="50"></td>
                <td>${item.id}</td>
                <td>${item.title}</td>
                <td>${item.price}</td></tr>`).join('')}
            </table>`;
            box1.innerHTML = table;
            loading.innerHTML = ``;

           
    } catch (error) {
        console.error(error);
    }
}
button.addEventListener('click', fetchData);
//fetchData();