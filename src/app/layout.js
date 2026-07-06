// app/layout.js or src/app/layout.js

import Header from "./components/Header";
import Preloader from "./components/Preloader";
import Providers from "./components/Providers";
import "./globals.css";
import "../assets/scss/style.scss";
import "@/assets/scss/style.scss";
import "swiper/css";
import "swiper/css/pagination";
import Footer from "./components/Footer";
import "./custom-style.css";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Crconi | We are Crconi Digital ",
  description:
    "We are Crconi Digital, a leading digital transformation consultancy dedicated to empowering businesses with innovative solutions and strategies.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" webcrx="">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
          integrity="sha512-yQTRT9JXtWfXjmk9xQalhRCbRB+TgOdvH8SK37FkTfO8vtuWTs4XEz3o6Og1U6mqlzHt4OYoHJZ3Xv3Pbbfl7A=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />

        {/* ✅ Favicon */}
        <link rel="icon" href="/favicon.ico" />

        {/* ✅ Open Graph Tags */}
        <meta property="og:title" content="Crconi | We are Crconi Digital" />
        <meta
          property="og:description"
          content="We are Crconi Digital, a leading digital transformation consultancy."
        />
        <meta
          property="og:image"
          content="https://crconidigital.com/assets/images/logo/crconidigital.png"
        />
        <meta property="og:url" content="https://crconidigital.com/" />
        <meta property="og:type" content="website" />

        {/* ✅ Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Crconi | We are Crconi Digital" />
        <meta
          name="twitter:description"
          content="We are Crconi Digital, a leading digital transformation consultancy."
        />
        <meta
          name="twitter:image"
          content="https://crconidigital.com/assets/images/logo/crconidigital.png"
        />
      </head>
      <body className="antialiased font-sans theme-1-background overflow-clip">
        <Providers>
          <Preloader />
          <Header />
          <main>{children}</main>
          
          <Toaster position="top-right" reverseOrder={false} />
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
