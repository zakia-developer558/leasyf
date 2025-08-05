"use client";

import ProductCard from "@/components/ProductCard";
import ProductImage1 from "@/assets/products/product_image1.png";
import ProductImage2 from "@/assets/products/product_image2.png";
import ProductImage3 from "@/assets/products/product_image3.png";
import ProductImage4 from "@/assets/products/product_image4.png";
import ProductImage5 from "@/assets/products/product_image5.png";
import ProductImage6 from "@/assets/products/product_image6.png";
import ProductImage7 from "@/assets/products/product_image7.png";
import ProductImage8 from "@/assets/products/product_image8.png";
import Pagination from "../Pagination";

const PRODUCTS_DATA = [
  {
    id: 1,
    title: "Koparka Liebherr",
    description: "Koparka gąsienicowa wersja do wyburzenia",
    location: "Poznań, Wielkopolska",
    price_per_day: "250 zł",
    images: [ProductImage1, ProductImage2, ProductImage3],
    isInWishlist: true,
    rating: 4.5,
    reviewsCount: 12,
  },
  {
    id: 2,
    title: "Koparka Liebherr",
    description: "Koparka gąsienicowa wersja do wyburzenia",
    location: "Poznań, Wielkopolska",
    price_per_day: "250 zł",
    images: [ProductImage2, ProductImage3, ProductImage4],
    isInWishlist: true,
    rating: 4.2,
    reviewsCount: 8,
  },
  {
    id: 3,
    title: "Koparka Liebherr",
    description: "Koparka gąsienicowa wersja do wyburzenia",
    location: "Poznań, Wielkopolska",
    price_per_day: "250 zł",
    images: [ProductImage3, ProductImage4, ProductImage5],
    isInWishlist: true,
    rating: 3.4,
    reviewsCount: 18,
  },
  {
    id: 4,
    title: "Koparka Liebherr",
    description: "Koparka gąsienicowa wersja do wyburzenia",
    location: "Poznań, Wielkopolska",
    price_per_day: "250 zł",
    images: [ProductImage4, ProductImage5, ProductImage6],
    isInWishlist: true,
    rating: 4.8,
    reviewsCount: 10,
  },
  {
    id: 5,
    title: "Koparka Liebherr",
    description: "Koparka gąsienicowa wersja do wyburzenia",
    location: "Poznań, Wielkopolska",
    price_per_day: "250 zł",
    images: [ProductImage5, ProductImage6, ProductImage7],
    isInWishlist: true,
    rating: 2.6,
    reviewsCount: 2,
  },
  {
    id: 6,
    title: "Koparka Liebherr",
    description: "Koparka gąsienicowa wersja do wyburzenia",
    location: "Poznań, Wielkopolska",
    price_per_day: "250 zł",
    images: [ProductImage6, ProductImage7, ProductImage8],
    isInWishlist: true,
    rating: 4.9,
    reviewsCount: 72,
  },
  {
    id: 7,
    title: "Koparka Liebherr",
    description: "Koparka gąsienicowa wersja do wyburzenia",
    location: "Poznań, Wielkopolska",
    price_per_day: "250 zł",
    images: [ProductImage7, ProductImage8, ProductImage1],
    isInWishlist: true,
    rating: 4.1,
    reviewsCount: 72,
  },
  {
    id: 8,
    title: "Koparka Liebherr",
    description: "Koparka gąsienicowa wersja do wyburzenia",
    location: "Poznań, Wielkopolska",
    price_per_day: "250 zł",
    images: [ProductImage8, ProductImage1, ProductImage2],
    isInWishlist: true,
    rating: 3.8,
    reviewsCount: 22,
  },
];

const FavouritesSection = () => {
  return (
    <section className="px-0 sm:px-6 lg:px-8 py-8">
      <ul className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {PRODUCTS_DATA.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
      <Pagination totalItems={20} className="mt-10" />
    </section>
  );
};

export default FavouritesSection;
