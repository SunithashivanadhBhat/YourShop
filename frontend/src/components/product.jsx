import {React, useState} from 'react'
import "./createAccoun.css";
import Nav from "./nav.jsx";
import { buildApiUrl } from "../api";
export default function Product() {
    const [product, setProduct]= useState({
      title:"",
      image:"",
      price:"",
      category:"",
      description:""
      })
      const handleChange=(e)=>{
        setProduct({...product,   [e.target.name]: e.target.value})
    
      }
    const handleSubmit=async(e)=>{
      e.preventDefault();
      try{
  const res= await fetch(buildApiUrl("/user/productAdd"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
    credentials: "include"
  })
  const result= await res.json();
  console.log(result);
  alert(result);
      }
      catch(error){
        {console.log(error)}
        alert("There is an error occured");
      }
    }
   
  return (
    <div>
         <>
    <Nav/>
    <div id="Create">
        <h1>Add Your Product!!</h1>
        <form style={{height:"301px"}}>
        Enter the title<input type="text" name="title" onChange={handleChange}/>
       <input type="file"name="image" onChange={handleChange}/>
        Enter the price<input type="Number" name="price" onChange={handleChange}/>
        Enter the category<input type="text" name="category" onChange={handleChange}/>
        Enter the description<input type="text" name="description" onChange={handleChange}/>
        <button type="submit" onClick={handleSubmit}>Submit</button>
        </form>
    </div>
    </>
    </div>
  )
}
