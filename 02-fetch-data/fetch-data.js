// const { log } = require('console');
// const fs = require('fs');
// const https = require('https');

// https.get("https://jsonplaceholder.typicode.com/users",(res)=>{
     
//      let data = ""
     
//     res.on('data',(chunk)=>{
//       data += chunk
//     })

//     res.on("end",() =>{
//         console.log("api response",JSON.parse(data));
//       }).on("error",(err)=>{
//         console.log(err);
        
//       })
// })


//Modern way (fetch method)

// import fetch from "node-fetch";

// async function fetchData() {
//   try {
//     const response = await fetch("https://jsonplaceholder.typicode.com/users")
//     const data = await response.json()
//     console.log(data); 
//   } catch (error) {
//     console.log(error);
    
//   }
// }

// fetchData()

//Most popular (axios method)
 
import axios from "axios";

async function fetchData() {
  try {
    const response = await axios.get("https://jsonplaceholder.typicode.com/users") 
    console.log("api response",response.data); 
  } catch (error) {
    console.log(error);
    
  }
}

fetchData()