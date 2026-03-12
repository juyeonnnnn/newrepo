// this file renders the homepage //http://localhost:3000/
// landing page: navbar, hero section, features, testimonials (none), footer

import Navbar from "@/components/layout/landingpage/Navbar";
import Hero from "@/components/layout/landingpage/Hero";
import Footer from "@/components/layout/landingpage/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-black">

      <Navbar />

      <main className="">
        <Hero />
      </main>

      <Footer />

    </div>
  );
}
