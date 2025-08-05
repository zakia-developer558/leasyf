"use client";
import { useEffect } from "react";

const VeriffVerification = () => {
  useEffect(() => {
    const apiUrl =
      process.env.NODE_ENV === "development"
        ? "http://localhost:5000/api/v1/auth/verify/veriff"
        : "https://leasy-be.vercel.app/api/v1/auth/verify/veriff";
    fetch(apiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.url) {
          // Redirect the user directly to the Veriff session URL
          window.location.href = data.url;
        } else {
          alert("Failed to start verification");
        }
      });
  }, []);

  return <div>Redirecting to verification...</div>;
};

export default VeriffVerification;
