import React from 'react'
import { useParams } from 'react-router-dom'
import { useState,useEffect } from 'react';
import axios from 'axios';

import Loader from './Loader';

const SingleProduct = () => {
    const {id} = useParams();
    console.log(id)
    const [product, setproduct] = useState({});
  const [loading , setLoading] = useState(false)

  async function fetchData() {
    setLoading(true)
    const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
    setproduct(response.data);
    setLoading(false)
  }
console.log(product)
  useEffect(() => {
    
    fetchData();

  }, []);
if(loading){
  return <Loader/>
}
  return (
    <>
  <div className="bg-zinc-900 min-h-screen flex items-center justify-center px-6 py-10">

  <div className="max-w-6xl w-full bg-zinc-800 rounded-xl shadow-lg grid md:grid-cols-2 gap-10 p-8">

    {/* Product Image */}
    <div className="flex items-center justify-center bg-white rounded-lg p-8">
      <img
        src={product.image}
        alt={product.title}
        className="h-80 object-contain"
      />
    </div>

    {/* Product Details */}
    <div className="flex flex-col gap-6 text-white">

      <h1 className="text-3xl font-bold">
        {product.title}
      </h1>

      <div className="flex items-center gap-4">
        <span className="bg-green-500 px-3 py-1 rounded-md text-sm">
          ⭐ {product.rating?.rate}
        </span>

        <span className="text-gray-400">
          {product.rating?.count} reviews
        </span>
      </div>

      <p className="text-3xl font-semibold text-blue-500">
        ₹ {product.price}
      </p>

      <p className="text-gray-300 leading-relaxed">
        {product.description}
      </p>

      <div className="flex gap-4 mt-4">
        <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition">
          Add to Cart
        </button>

        <button className="border border-gray-500 px-6 py-3 rounded-lg hover:bg-zinc-700 transition">
          Buy Now
        </button>
      </div>

    </div>

  </div>

</div>
    </>
  )
}

export default SingleProduct
