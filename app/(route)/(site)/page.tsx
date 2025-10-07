"use client"
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { toast } from "sonner";
import Hero from "../Home/Hero";
import Service from "../Home/Service";

export default function Home() {
  return (
    <>

      <Hero />
      <Service />
    </>
  );
}
