import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "./Loader"
import { useNavigate } from "react-router-dom";
const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading , setLoading] = useState(false)

  async function fetchData() {
    setLoading(true)
    const response = await axios.get("https://fakestoreapi.com/products");
    setProducts(response.data);
    setLoading(false)
  }

  useEffect(() => {
    
    fetchData();

  }, []);
if(loading){
  return <Loader/>
}
  return (
    <div className="bg-zinc-900 min-h-screen py-10 px-6">

      <h1 className="text-4xl font-bold text-center mb-10">
        Our Products
      </h1>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        
        {products.map((item) => {
          return (
           <Card key={item.id} item = {item} />
          );
        })}

      </div>
    </div>
  );
};

function Card ({item}){
  const navigate = useNavigate();
  return  <div onClick={() =>{
    navigate(`/products/${item.id}`)
  }}
              key={item.id}
              className="bg-zinc-900 rounded-xl shadow hover:shadow-xl transition duration-300 overflow-hidden group"
            >
              
           
              <div className="image h-56 flex items-center justify-center bg-gray-50">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-40 object-contain cursor-pointer"
                />
              </div>

           
              <div className=" details p-5 flex flex-col gap-3">

                <p className="font-semibold text-lg line-clamp-2">
                  {item.title}
                </p>

                <div className="flex items-center gap-3">
                  <span className="bg-green-500 text-white text-sm px-3 py-1 rounded-md">
                    ⭐ {item.rating.rate}
                  </span>

                  <span className="text-gray-500 text-sm">
                    {item.rating.count} reviews
                  </span>
                </div>

                <p className="text-xl font-bold text-blue-600">
                  ₹ {item.price}
                </p>

                <button className="mt-2 bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition">
                  Add to Cart
                </button>

              </div>
            </div>
}

export default Products;