import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen">


      <section className="bg-gradient-to-r from-black to-gray-800 text-white py-28">
        <div className="max-w-6xl mx-auto px-6 text-center">
          
          <h1 className="text-5xl font-bold mb-6">
            Welcome to Our Store
          </h1>

          <p className="text-lg text-gray-300 mb-8">
            Discover the best products with amazing quality and great prices.
          </p>

          <Link to="/products">
            <button className="bg-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
              Browse Products
            </button>
          </Link>

        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        
        <h2 className="text-3xl font-bold text-center mb-14">
          Why Shop With Us
        </h2>

        <div className="grid md:grid-cols-3 gap-10 text-center">

          <div className="bg-white shadow rounded-xl p-8">
            <h3 className="text-xl font-semibold mb-3">
              High Quality
            </h3>
            <p className="text-gray-600">
              We provide premium products with the best quality.
            </p>
          </div>

          <div className="bg-white shadow rounded-xl p-8">
            <h3 className="text-xl font-semibold mb-3">
              Fast Delivery
            </h3>
            <p className="text-gray-600">
              Get your orders delivered quickly and safely.
            </p>
          </div>

          <div className="bg-white shadow rounded-xl p-8">
            <h3 className="text-xl font-semibold mb-3">
              Secure Payment
            </h3>
            <p className="text-gray-600">
              Safe and secure payment options for every purchase.
            </p>
          </div>

        </div>
      </section>

      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-5xl mx-auto text-center px-6">
          
          <h2 className="text-4xl font-bold mb-4">
            Explore Our Products
          </h2>

          <p className="mb-8 text-lg">
            Browse through our collection and find what suits you best.
          </p>

          <Link to="/products">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200">
              Go to Products
            </button>
          </Link>

        </div>
      </section>

    </div>
  );
};

export default Home;