import Hero from "@/app/components/pages/Hero";
import Feature from "@/app/components/pages/Feature";
import Work from "@/app/components/pages/Work";
import Ai from "@/app/components/pages/Ai";
import Dashboard from "@/app/components/pages/Dashboard";
import Testimonials from "@/app/components/pages/Testimonials";
import Price from "@/app/components/pages/Price";
import Create from "@/app/components/pages/Create";

export default function Home() {
  return (
    <>
      <Hero />
      <Feature />
      <Work />
      <Ai />
      <Dashboard />
      <Testimonials />
      <Price />
      <Create />
    </>
  );
}
