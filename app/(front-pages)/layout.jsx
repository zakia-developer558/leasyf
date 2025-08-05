"use client"
import { cn } from "@/lib/utils";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { lato, firaSans } from "@/lib/fonts";
// import { Toaster } from 'react-hot-toast';
import "../globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="pl" translate="no">
      <head>
        <meta name="google" content="notranslate" />
        <meta name="robots" content="notranslate" />
        <title>LEASY</title>
        <meta name="description" content="LEASY" />
      </head>
      <body
        className={cn(
          "antialiased font-lato flex flex-col min-h-screen",
          lato.variable,
          firaSans.variable
        )}
      >
        {/* Wrapper with max-width */}
        <div className="max-w-[1400px] mx-auto w-full flex-grow">
          <Header />
          {/* <Toaster position="top-center" /> */}
          <main className="mb-16">{children}</main>
        </div>
        {/* Footer stays full width */}
        <Footer className="w-full" />
      </body>
    </html>
  );
}
