"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import useLenis from "@/hooks/useLenis";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

const Artists = dynamic(() => import("@/components/Artists"), { ssr: false });
const Featured = dynamic(() => import("@/components/Featured"), { ssr: false });

/**
 * Home Page — Kurate-inspired
 * 
 * 1. Cinematic loader with curtain split
 * 2. Grid background + noise overlay
 * 3. Smooth section composition
 */
export default function Home() {
  const [loading, setLoading] = useState(true);

  useLenis();

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}

      <AnimatePresence>
        {!loading && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Grid Background */}
            <div className="grid-bg" />
            <CustomCursor />

            <Navbar />
            <Hero />
            <Artists />
            <Featured />
            <Footer />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  );
}
