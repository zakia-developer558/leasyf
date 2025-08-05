'use client';

import AnnouncementCard from "@/components/AnnouncementCard";
import FooterBanner from "@/components/FooterBanner";
import DownloadApplicationSection from "@/components/general-sections/DownloadApplicationSection";
import ReviewSection from "@/components/general-sections/ReviewSection";
import Heading from "@/components/Heading";
import NavigationBar from "@/components/NavigationBar";
import ProductDetailsProducts from "@/components/ProductDetailsProducts";
import { RatingBox } from "@/components/RatingBox";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import Head from "next/head";
import { ReviewsList } from "@/components/ReviewList";

const ProductDetailsClient = () => {
  const searchParams = useSearchParams();
  const slugWithId = searchParams.get("_id");
  const adId = slugWithId?.split('_').pop();
  const urlProductTitle = slugWithId?.split('_')[0]?.replace(/-/g, ' ');
  
  const [ad, setAd] = useState(null);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [metaTitle, setMetaTitle] = useState(urlProductTitle || "Produkt | Leasy");
  const [metaDescription, setMetaDescription] = useState("Opis produktu");

  useEffect(() => {
    const fetchAdData = async () => {
      if (!adId) return;
      setLoading(true);
      setError(null);
      
      try {
        const token = localStorage.getItem("token");
        
        console.log("Fetching ad data for ID:", adId);
        
        // Fetch main ad data
        const [adResponse, descResponse] = await Promise.all([
          axios.get(
            `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/ad/get-ads/${adId}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          ),
          axios.get(
            `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/ad/ad-description/${adId}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          )
        ]);

        console.log("API responses:", { ad: adResponse.data, desc: descResponse.data });

        if (adResponse.data?.success) {
          setAd(adResponse.data.ad);
          // Use the actual product title from API if available
          if (adResponse.data.ad?.title) {
            setMetaTitle(`${adResponse.data.ad.title} | Leasy`);
          }
        } else {
          setError("Nie znaleziono ogłoszenia.");
        }

        if (descResponse.data?.success && descResponse.data.description) {
          setDescription(descResponse.data.description);
          setMetaDescription(descResponse.data.description);
        }
      } catch (err) {
        console.error("Error fetching ad data:", err);
        setError("Błąd podczas pobierania ogłoszenia.");
      } finally {
        setLoading(false);
      }
    };

    fetchAdData();
  }, [adId]);

  return (
    <>
      <Head>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content={ad?.images?.[0] || "/default-image.jpg"} />
        <meta property="og:url" content={
          `https://leasy-virid.vercel.app/productdetails?_id=${
            ad ? `${ad.title?.replace(/\s+/g, '-')}_${adId}` : slugWithId
          }`
        } />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={ad?.images?.[0] || "/default-image.jpg"} />
      </Head>

      <div>
        {loading && <div className="p-8 text-center">Ładowanie...</div>}
        {error && <div className="p-8 text-center text-red-600">{error}</div>}
        {ad && <AnnouncementCard ad={ad} />}

        <div className="px-4 sm:px-6 md:px-10">
  <RatingBox adId={adId} />
</div>

<div className="px-4 sm:px-6 md:px-10 max-w-[850px] w-full">
  <ReviewsList adId={adId} />
  <NavigationBar />
</div>

        <div className="pt-6 px-4 sm:px-6 md:px-10">
          <ProductDetailsProducts currentProductId={adId} />
        </div>
        <div>
          <DownloadApplicationSection />
        </div>
      </div>
    </>
  );
};

export default ProductDetailsClient;