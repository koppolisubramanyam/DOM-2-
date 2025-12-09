// let arr = [{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }];
// let div = document.createElement("div");
// arr.forEach((res) => {
//   let p = document.createElement("p");
//   p.innerHTML = "ID "+res.id
//   // `
//   //               <p>ID: ${res.id}</p>
//   //               `
//   div.appendChild(p);


// let arr=["kali", "gopi", "sai"]
// let container=document.createElement("div")
// arr.forEach(val=>{
//     let p=document.createElement("p");
//     p.innerHTML=`
//    <h3>Name : ${val}</h3>
//     `
//    container.appendChild(p)
// })
// document.body.appendChild(container)

//   document.body.appendChild(div);
// });




// let arr=["Hi","Hello"]
// let div=document.createElement("div")
// arr.forEach(res=>{
//   let p=document.createElement("p")
//   p.innerHTML=
//   // "ID : "+res
//   `
//   <p>ID: ${res}</p>
//   `
//   div.appendChild(p)
//   // document.body.appendChild(div)
  
// })
// document.body.appendChild(div);



// let div=document.getElementById("main")
// arr.forEach(obj=>{
//   let p=document.createElement("p") 
   
//   p.innerHTML=`
//    <p>ID : ${obj.id}</p>
   
//    `
//    div.appendChild(p)



// let arr = [{ id: "1", name: "ravi" }, { id: "2" }, { id: "3" }, { id: "4" }];

// let div=document.getElementById("main")
// arr.forEach(res=>{
//   let p=document.createElement("p")
//   // console.log(p);
//   p.innerHTML=`
//   <p>ID: ${res.id}</p>
//   `
//   div.appendChild(p)
//   document.body.appendChild(div)

  
// })



async function getData() {
  let res=await fetch("https://fakestoreapi.com/products/")
  try {
    if(!res.ok){
      throw "something went wrong"
    }
    let data=await res.json();
    fetchData(data)
  } catch (error) {
    console.log(error)
    
  }
  
}



function fetchData(data){
  let parent=document.getElementById("main")
data.forEach(element => {
  let child=document.createElement("div")
  child.innerHTML = `
  <h2>ID: ${element.id}</h2>
  <p>Description: ${element.description}</p>
  <p>Price: ${element.price}</p>
  <img src='${element.image}'>
 
  `

  parent.appendChild(child)

});
}

getData()




// async function getData() {
//   try {
//     let res = await fetch("https://fakestoreapi.com/products");
//     if (!res.ok) {
//       throw new Error("Something went wrong");
//     }
//     let data = await res.json();
//     fetchData(data);
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// container > div > img {
//     display: block;
//     margin: auto;
//     background-color: lightgray;   /* ← Add this */
//     padding: 10px;                 /* Optional: adds spacing */
//     border-radius: 10px;           /* Optional: rounded corners */
// }


// function fetchData(data) {
//   let container = document.getElementById("main");
//   data.forEach((obj) => {
//     let child = document.createElement("div");
//     child.innerHTML = `
//     <h3>Id : ${obj.id}</h3>
//     <p>Title : ${obj.title}</p>
//     <img src='${obj.image}'>

//     `;
//     container.appendChild(child);
//   });
// }

// getData();






