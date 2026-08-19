"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";

const sakeData = [
  {
    id: "junmai-daiginjo",
    name: "純米大吟醸",
    category: "フルーティー・エレガント",
    ratio: "35%",
    image: "/images/bottle.png",
  },
  {
    id: "junmai-ginjo",
    name: "純米吟醸",
    category: "フルーティー・エレガント",
    ratio: "50%",
    image: "/images/bottle.png",
  },
  {
    id: "tokubetsu-junmai",
    name: "特別純米",
    category: "リッチ・旨味",
    ratio: "60%",
    image: "/images/bottle.png",
  },
  {
    id: "honjozo",
    name: "本醸造",
    category: "淡麗辛口",
    ratio: "65%",
    image: "/images/bottle.png",
  },
];

const categories = ["すべて", "フルーティー・エレガント", "リッチ・旨味", "淡麗辛口"];

export default function Collection() {
  const [activeCategory, setActiveCategory] = useState("すべて");

  const filteredSake = activeCategory === "すべて" 
    ? sakeData 
    : sakeData.filter(s => s.category === activeCategory);

  return (
    <div className="pt-24 pb-32 bg-[#F9F8F6] text-[#2C2C2C] min-h-screen">
      <div className="container mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-serif mb-6">商品一覧</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              妥協なき品質を追求した蔵白のラインナップ。シーンや好みに合わせて、あなたに最適な一本をお選びください。
            </p>
          </div>
        </FadeIn>

        {/* Filter */}
        <FadeIn delay={0.2}>
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm transition-colors ${
                  activeCategory === cat 
                    ? "bg-[#2C2C2C] text-[#F9F8F6]" 
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredSake.map((sake, index) => (
            <FadeIn key={sake.id} delay={0.1 * index}>
              <Link href={`/collection/${sake.id}`} className="group block text-center bg-white p-6 rounded-sm border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="relative h-[300px] mb-6 overflow-hidden flex items-center justify-center bg-[#f4f4f4] rounded-t-full">
                  <Image
                    src={sake.image}
                    alt={sake.name}
                    width={120}
                    height={280}
                    className="object-contain transform group-hover:scale-105 transition-transform duration-500 h-full drop-shadow-lg"
                  />
                </div>
                <h3 className="text-xl font-serif mb-1">{sake.name}</h3>
                <p className="text-gray-500 text-sm mb-3">{sake.category}</p>
                <span className="text-[#D4AF37] uppercase tracking-widest text-[10px] border border-[#D4AF37] px-2 py-1">
                  精米歩合 {sake.ratio}
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
