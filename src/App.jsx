// // // // // // import { useReducer } from "react"

import { useState } from "react"

// import { useEffect, useState } from "react";

// // import { useState } from "react"

// // // import useCounter from "./component/useCounter"

// // // // import { useMemo, useState } from "react"

// // // // // import { useRef } from "react"


// // // // // // function reducer(state,action) {

// // // // // //   if (action === "increase") {
// // // // // //     return state+1
    
// // // // // //   }

// // // // // //     if (action === "decrease") {
// // // // // //     return state - 1;
// // // // // //   }

// // // // // //   if (action === "reset") {
// // // // // //     return 0;
// // // // // //   }

// // // // // //   return state;
  
// // // // // // }



// // // // // // function App() {
// // // // // //   const [count, dispatch] = useReducer(reducer,0)
// // // // // //   return (
// // // // // //     <>

// // // // // //     <h1>{count}</h1>

// // // // // //     <button  onClick={()=> dispatch("increase")}   >Increase</button>
// // // // // //     <button  onClick={()=> dispatch("decrease")}   >Decrease</button>
    
// // // // // //     </>
// // // // // //   )
// // // // // // } 

// // // // // // export default App



// // // // // function App() {

// // // // //   const inputRef = useRef(null);

// // // // //   const handleClick = ()=>{
// // // // //     inputRef.current.focus();
// // // // //   }


// // // // //   return (
// // // // //     <>
// // // // //     <input ref={inputRef} placeholder="Enter name" />

// // // // //     <button onClick={handleClick}  >Focus Input</button>
    
    
// // // // //     </>
// // // // //   )
// // // // // }

// // // // // export default App



// // // // function App() {
// // // //   const [number, setNumber] = useState(5)
// // // //   const [count, setCount] = useState(0)

// // // // const square = useMemo(()=>{
// // // // console.log("Calculatinggg");
// // // // return number*number
// // // // },[number])

// // // //   return (
// // // //     <>

// // // //     <h2>Square: {square}</h2>

// // // //     <button  onClick={()=> setNumber(number+1)}   >Change num</button>
// // // //     <h2>Count {count}</h2>

// // // //     <button  onClick={()=> setCount(count+1)} >Increase Cout</button>
    
// // // //     </>
// // // //   )
// // // // }

// // // // export default App.




// // // function App() {

// // //   const {count, increase, decrease} = useCounter()
// // //   return (
// // //     <>
// // //     <h1>{count}</h1>
    
// // //     <button onClick={increase}  >Increase</button>

// // //     <button  onClick={decrease} >Decrease</button>
    
    
// // //     </>
// // //   )
// // // }

// // // export default App


// // function App() {

// //   const [count, setCount] = useState(0);

// //   return (
// //     <>

// //     <h1>{count}</h1>
    
// //     </>
// //   )
// // }

// // export default App




// function App() {
// const [users, setUsers] = useState([]);
// const [loading, setLoading] = useState(true);
// const [error, setError] = useState("");

// useEffect(()=>{

//   const getUsers = async()=>{

// try {
  

//   const response = await fetch(  "https://jsonplaceholder.typicode.com/users");


//   if (!response.ok) {
//     throw new Error("Failed to fetch");
//   }

//   const data = await response.json();
//   setUsers(data)
// } catch (error) {
//   setError(error.message)
  
// }finally{
//   setLoading(false)
// }

//   }

// getUsers()
// },[])

// if (loading) {
//   return <h2>Loading</h2>
  
// }

// if(error){
//   return <h2>{error}</h2>
// }


//   return (
//     <>
//     <h1>Users List</h1>

//     {users.map((user)=>(
//       <p key={user.id}>
//         {user.name}
//       </p>
//     ))}
    
//     </>
//   )
// }

// export default App




function App() {

  const [name, setName] = useState("")


  const handleSubmit= async (e)=>{
    e.preventDefault();

try {
  const response = await fetch(  "https://jsonplaceholder.typicode.com/users",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({name: name })
    }
  ); 

  const data = await response.json();

  console.log(data)
  alert("User added successful")



} catch (error) {
  console.log(error)
}



  }
  return (
<>

<form  onSubmit={handleSubmit}  >

<input type="text" value={name} onChange={(e)=> setName(e.target.value)} placeholder="Enter Your Name" />


<button type="submit" >Submit</button>



</form>

</> 
 )
}

export default App