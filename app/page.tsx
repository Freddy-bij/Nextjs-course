"use client";
import Link from "next/link";
import ProductCard from "./components/ProductCard";
import NavBar from "./components/NavBar";


export default function Home() {
  return (
    <div>
    <NavBar/>
      <h1>Hello world</h1>
      <Link href="/users">Users</Link>
      <ProductCard/>
    </div>
  );
}
