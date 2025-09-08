import React from "react";
import Header from "../../Components/Home Components/Header/Header";
import HeroSlider from "../../Components/Home Components/Slider/HeroSlider";
import PopularCategories from "../../Components/Home Components/Categories/PopularCategories";
import Products from "../../Components/Home Components/Products/Products";
import Footer from "../../Components/Home Components/Footer/Footer";

export default function Home() {
  return (
    <div className="container mx-auto mt-5 flex flex-col gap-y-6">
      <Header />
      <HeroSlider />
      <PopularCategories />
      <Products />
      <Footer />
    </div>
  );
}
