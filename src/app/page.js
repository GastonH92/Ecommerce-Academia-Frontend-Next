import Image from "next/image";
import Header from "@/components/Header/Header";
import AllProducts from "@/components/Products/AllProducts";
import Navbar from "@/components/Navbar/Navbar";
import CartModal from "./Cart/CartModal";

export default function Home() {
  return (
    <div className="bg-zinc-900 min-h-screen text-white">
    <Navbar/>  
    <CartModal/>
   
    
   <Header/>
   
   <AllProducts/>
    </div>
  );
}
