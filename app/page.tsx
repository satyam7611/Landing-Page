import Image from "next/image";
import Hero from "@/components/home/Hero";
import Programs from "../components/home/Programs";
import Pricing from "@/components/home/Pricing";
import BlogSection from "@/components/home/BlogSection";
export default function Home() {
  return (
    <>
     <Hero/>
     <Programs/>
     <Pricing/>
     <BlogSection/>
    </>
  );
}
