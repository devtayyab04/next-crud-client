import React from "react";
import Link from "next/link";

const Cards = () => {
  return (
    <>
      <section className="text-gray-600 body-font">
        <div className="container px-5 py-15 mx-auto">
          <div className="flex flex-wrap -m-4">
            <div className="p-4 md:w-1/3">
              <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
                <img
                  className="lg:h-48 md:h-36 w-full object-cover object-center"
                  src="https://images.ctfassets.net/9htf9uzhsn4z/51ynRwyfYI3iCsHLT7n9ew/0987e51e30a65974ac6adc97c84c84ed/lulu-products-product-types-print-books-2x.jpg?w=2880&h=960&fm=webp"
                  alt="blog"
                />
                <div className="p-6">
                  <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">
                    CATEGORY
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    The Catalyzer
                  </h1>
                  <p className="leading-relaxed mb-3">
                    Photo booth fam kinfolk cold-pressed sriracha leggings
                    jianbing microdosing tousled waistcoat.
                  </p>
                  <span className="mb-3">$21.15</span>
                  <div className="flex items-center flex-wrap my-5">
                    <Link href="/updateform">
                      <button className="px-8 py-3 rounded-2xl  bg-blue-600 text-white mr-3 cursor-pointer border border-black">
                        Update
                      </button>
                    </Link>
                    <button className="px-8 py-3 rounded-2xl  bg-red-500 text-white cursor-pointer border border-black">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 md:w-1/3">
              <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
                <img
                  className="lg:h-48 md:h-36 w-full object-cover object-center"
                  src="https://img.freepik.com/free-photo/cosmetic-male-beauty-products-with-display_23-2150435210.jpg?semt=ais_hybrid&w=740&q=80"
                  alt="blog"
                />
                <div className="p-6">
                  <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">
                    CATEGORY
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    The 400 Blows
                  </h1>
                  <p className="leading-relaxed mb-3">
                    Photo booth fam kinfolk cold-pressed sriracha leggings
                    jianbing microdosing tousled waistcoat.
                  </p>
                  <span className="mb-3">$21.15</span>
                  <div className="flex items-center flex-wrap my-5">
                    <Link href="/updateform">
                      <button className="px-8 py-3 rounded-2xl  bg-blue-600 text-white mr-3 cursor-pointer border border-black">
                        Update
                      </button>
                    </Link>
                    <button className="px-8 py-3 rounded-2xl  bg-red-500 text-white cursor-pointer border border-black">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 md:w-1/3">
              <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
                <img
                  className="lg:h-48 md:h-36 w-full object-cover object-center"
                  src="https://images.squarespace-cdn.com/content/v1/5ed6e10fb011a123217ba702/1727139534806-K219WNSVFLFTG6QOO2I3/unsplash-image-164_6wVEHfI.jpg"
                  alt="blog"
                />
                <div className="p-6">
                  <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">
                    CATEGORY
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Shooting Stars
                  </h1>
                  <p className="leading-relaxed mb-3">
                    Photo booth fam kinfolk cold-pressed sriracha leggings
                    jianbing microdosing tousled waistcoat.
                  </p>
                  <span className="mb-3">$21.15</span>
                  <div className="flex items-center flex-wrap my-5 ">
                    <Link href="/updateform">
                      <button className="px-8 py-3 rounded-2xl  bg-blue-600 text-white mr-3 cursor-pointer border border-black">
                        Update
                      </button>
                    </Link>
                    <button className="px-8 py-3 rounded-2xl  bg-red-500 text-white cursor-pointer border border-black">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Cards;
