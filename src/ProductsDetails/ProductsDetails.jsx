import React, { useEffect, useState } from 'react'
import {useParams} from 'react-router-dom'
export default function ProductsDetails() {
    let {id} =useParams()
    let [product,setProduct] = useState([])
   async function getProduct(){
        let response = await fetch(`https://fakestoreapi.com/products/${id}`)
        let data = await response.json()
        setProduct(data)
    }
    useEffect(()=>{
        getProduct()
    },[id])
  return (
    <div>ProductsDetails
        <h1>{id}</h1>
        <h1>{product.title}</h1>
        <img src={product.image} alt="image" />
    </div>
  )
}
