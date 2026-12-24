
import { useState } from "react";

import Hero from "./Hero";
import Intro from "./Intro";
import Artisan from "./Artisan";
import HowItWorks from "./HowItWorks";

import Products from "../products/Products.jsx";
import productsData from "../data/products.js";

function Home() {
  const [products] = useState(() => {
    const savedProducts = localStorage.getItem("ethioGlobalProducts");

    return savedProducts
      ? JSON.parse(savedProducts)
      : productsData;
  });

  return (
    <>
      <Hero />
      <Intro />
      <Products products={products} />
      <Artisan />
      <HowItWorks />
    </>
  );
}

export default Home;
