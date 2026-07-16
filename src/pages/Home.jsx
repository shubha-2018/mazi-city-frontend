/**
 * Home.jsx
 * Homepage: HeroSlider → Browse Categories → Popular Shops → Why Mazi City
 */

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import HeroSlider from "../components/HeroSlider.jsx";
import CategoryCard from "../components/CategoryCard.jsx";
import ShopCard from "../components/ShopCard.jsx";
import Features from "../components/Features.jsx";

import { categoriesData } from "../data/categoriesData.js";
import { shopsData } from "../data/shopsData.js";


export default function Home() {

  const navigate = useNavigate();

  const scrollStrip = (direction) => {
    const strip = document.getElementById("popular-strip");
    if (strip) {
      strip.scrollBy({ left: direction * 220, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Hero Section */}
      <HeroSlider />

      <div className="container">

        {/* Categories Section */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Browse Categories</h2>
            <Link to="/categories" className="section-link">
              View All <FiChevronRight size={15} />
            </Link>
          </div>

          <div className="home-cat-grid">
            {categoriesData.map((category) => (
              <CategoryCard
                key={category.id}
                icon={category.icon}
                label={category.label}
                color={category.color}
                onClick={() => navigate(`/shops?cat=${category.route}`)}
              />
            ))}
          </div>
        </section>

        {/* Popular Shops Section */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Popular Shops</h2>
            <div className="shop-controls">
              <Link to="/shops" className="section-link">View All</Link>
              <button className="scroll-arrow" onClick={() => scrollStrip(-1)}>
                <FiChevronLeft size={18} />
              </button>
              <button className="scroll-arrow" onClick={() => scrollStrip(1)}>
                <FiChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="popular-strip" id="popular-strip">
            {shopsData.map((shop) => (
              <ShopCard key={shop.id} shop={shop} variant="vertical" />
            ))}
          </div>
        </section>

      </div>

      {/* Why Choose Mazi City — full-width section */}
      <Features />

      <style>{`
        .home-cat-grid {
          display: grid;
          grid-template-columns: repeat(8, 1fr);
          gap: 14px;
        }

        .popular-strip {
          display: flex;
          gap: 16px;
          overflow-x: auto;
          padding-bottom: 8px;
          scrollbar-width: none;
        }

        .popular-strip::-webkit-scrollbar { display: none; }

        .popular-strip > * {
          flex-shrink: 0;
          width: 200px;
        }

        .shop-controls {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .scroll-arrow {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid var(--border);
          background: var(--white);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--text-secondary);
        }

        .scroll-arrow:hover {
          color: var(--primary);
          border-color: var(--primary);
        }

        @media (max-width: 1024px) {
          .home-cat-grid { grid-template-columns: repeat(4, 1fr); }
        }

        @media (max-width: 600px) {
          .home-cat-grid { grid-template-columns: repeat(4, 1fr); gap: 8px; }
        }

        @media (max-width: 400px) {
          .home-cat-grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
    </>
  );
}