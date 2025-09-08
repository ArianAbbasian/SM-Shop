import React from "react";
import { FaTh } from "react-icons/fa";
import { useDarkMode } from "../../../Hooks/useDarkMode";
import MainBtn from "../../Common/Buttons/MainBtn";

const PopularCategories = () => {
  const { isDark } = useDarkMode();

  const categories = [
    {
      id: 1,
      name: "Shoes",
      image: process.env.PUBLIC_URL + "/Images/Shoe.png",
    },
    {
      id: 2,
      name: "Hoodies",
      image: process.env.PUBLIC_URL + "/Images/Hoodie.png",
    },
    {
      id: 3,
      name: "T-Shirts",
      image: process.env.PUBLIC_URL + "/Images/Tshirt.png",
    },
    {
      id: 4,
      name: "Caps & Hats",
      image: process.env.PUBLIC_URL + "/Images/Cap.png",
    },
    {
      id: 5,
      name: "Jackets",
      image: process.env.PUBLIC_URL + "/Images/Jacket.png",
    },
    {
      id: 6,
      name: "Socks",
      image: process.env.PUBLIC_URL + "/Images/Socks.png",
    },
    {
      id: 7,
      name: "Accessories",
      image: process.env.PUBLIC_URL + "/Images/Bag.png",
    },
  ];

  return (
    <section className="mx-4 lg:container mt-20">
      {/* SECTION TITLE */}
      <div className="flex flex-col gap-y-4 xs:flex-row items-center justify-between w-full text-center xs:text-start">
        <div className="flex items-center gap-x-2 sm:gap-x-4">
          <span
            className={`size-12 hidden xs:flex rounded-lg ${
              isDark ? "bg-gray-800" : "bg-white"
            } shadow-lg flex-center transition-all duration-300 hover:scale-105`}
          >
            <FaTh
              className={`size-5 ${
                isDark ? "text-blue-400" : "text-blue-600"
              } transition-colors duration-300`}
            />
          </span>
          <div className="space-y-1 md:space-y-2">
            <h3
              className={`text-2xl md:text-3xl font-bold ${
                isDark ? "text-gray-50" : "text-gray-800"
              } transition-colors duration-300`}
            >
              Popular
              <span className="text-blue-600 dark:text-blue-400 ml-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Categories
              </span>
            </h3>
            <p
              className={`text-sm md:text-base ${
                isDark ? "text-gray-300" : "text-gray-600"
              } transition-colors duration-300`}
            >
              Discover our latest and most trendy collections
            </p>
          </div>
        </div>
        <div className="w-full xs:w-auto flex justify-center items-center gap-x-2">
          <MainBtn title={`View All`} />
        </div>
      </div>

      {/* CATEGORY ITEMS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 md:gap-6 mt-12">
        {categories.map((category, index) => (
          <a
            key={category.id}
            href="/shop"
            className={`group flex flex-col items-center p-4 rounded-2xl transition-all duration-300 cursor-pointer ${
              isDark
                ? "bg-gray-800 hover:bg-gray-750 text-gray-200"
                : "bg-white hover:bg-gray-50 text-gray-800 shadow-md hover:shadow-xl"
            } transform hover:-translate-y-1 hover:scale-105 ${
              index >= 6 ? "hidden md:flex" : "flex"
            }`}
          >
            <div className="relative mb-3">
              <div className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-xl overflow-hidden ">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
            <p className="text-xs md:text-sm font-semibold text-center line-clamp-2 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
              {category.name}
            </p>
          </a>
        ))}
      </div>

      {/* BOTTOM GRADIENT */}
      <div className="mt-16 text-center">
        <div
          className={`inline-block h-1 w-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full ${
            isDark ? "opacity-60" : "opacity-80"
          } transition-opacity duration-300`}
        ></div>
      </div>
    </section>
  );
};

export default PopularCategories;
