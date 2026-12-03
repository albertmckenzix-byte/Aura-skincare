import React, { useState, useEffect, useRef, useLayoutEffect, useCallback } from 'react';
import { Check } from 'lucide-react';
import { formatPrice } from '../utils/formatters';

import creamCleanserImg from '../assets/images/product-cream-cleanser.jpg';
import radianceSerumImg from '../assets/images/product-radiance-serum.jpg';
import dailyMoisturizerImg from '../assets/images/product-daily-moisturizer.jpg';
import mineralSunscreenImg from '../assets/images/product-mineral-sunscreen.jpg';
import niacinamideTonerImg from '../assets/images/product-niacinamide-toner.jpg';

// 5 Core Best Sellers
const CORE_PRODUCTS = [
  {
    id: 'p2',
    name: 'کرم شوینده ملایم',
    description: 'شوینده روزانه ملایم مناسب انواع پوست',
    price: 32.0,
    image: creamCleanserImg,
  },
  {
    id: 'p3',
    name: 'سرم درخشان‌کننده پوست',
    description: 'سرم ویتامین C روشن‌کننده و آبرسان',
    price: 48.0,
    image: radianceSerumImg,
  },
  {
    id: 'p5',
    name: 'کرم ترمیم‌کننده روزانه',
    description: 'مرطوب‌کننده مغذی برای سلامت سد دفاعی پوست',
    price: 36.0,
    image: dailyMoisturizerImg,
  },
  {
    id: 'p7',
    name: 'ضدآفتاب مینرال محافظ',
    description: 'محافظت روزانه با SPF 50 و طیف گسترده',
    price: 28.0,
    image: mineralSunscreenImg,
  },
  {
    id: 'p9',
    name: 'تونر متعادل‌کننده نیاسینامید',
    description: 'تونر روزانه جمع‌کننده منافذ و متعادل‌ساز پوست',
    price: 26.0,
    image: niacinamideTonerImg,
  },
];

// Pre-staged infinite carousel array:
// Index 0 is staged offscreen to the left.
// Indices 1 to 5 are the 5 visible cards.
// Indices 6+ are staged on the right so the track is always completely full with NO empty gaps.
const INITIAL_CAROUSEL_ITEMS = [
  { ...CORE_PRODUCTS[4], instanceId: 'init-0' },
  { ...CORE_PRODUCTS[0], instanceId: 'init-1' },
  { ...CORE_PRODUCTS[1], instanceId: 'init-2' },
  { ...CORE_PRODUCTS[2], instanceId: 'init-3' },
  { ...CORE_PRODUCTS[3], instanceId: 'init-4' },
  { ...CORE_PRODUCTS[4], instanceId: 'init-5' },
  { ...CORE_PRODUCTS[0], instanceId: 'init-6' },
  { ...CORE_PRODUCTS[1], instanceId: 'init-7' },
  { ...CORE_PRODUCTS[2], instanceId: 'init-8' },
  { ...CORE_PRODUCTS[3], instanceId: 'init-9' },
];

export default function BestSellers({ onAddToCart, onNavigate = () => {} }) {
  const [products, setProducts] = useState(INITIAL_CAROUSEL_ITEMS);
  const [addedId, setAddedId] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-play direction: 'right' | 'left'
  const [direction, setDirection] = useState('right');

  // Exact card width in pixels (measured dynamically)
  const [cardWidth, setCardWidth] = useState(0);

  // Offset multiplier: -1 (resting), 0 (slid right), -2 (slid left)
  const [offsetMultiplier, setOffsetMultiplier] = useState(-1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const isAnimatingRef = useRef(false);

  // Interactive Drag & Swipe state
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStartXRef = useRef(0);
  const hasDraggedRef = useRef(false);

  const containerRef = useRef(null);
  const cardSampleRef = useRef(null);
  const autoPlayTimerRef = useRef(null);

  // Measure card width accurately across all screen sizes
  const measureCardWidth = () => {
    if (cardSampleRef.current) {
      const width = cardSampleRef.current.getBoundingClientRect().width;
      if (width > 0) {
        setCardWidth(width);
      }
    }
  };

  useLayoutEffect(() => {
    measureCardWidth();
  }, []);

  useEffect(() => {
    measureCardWidth();
    const handleResize = () => measureCardWidth();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [products]);

  // Slide right: moves all cards rightward
  const slideRight = useCallback(() => {
    if (isAnimatingRef.current || cardWidth === 0) return;
    isAnimatingRef.current = true;
    setIsTransitioning(true);
    setDragOffset(0);
    setOffsetMultiplier(0);
  }, [cardWidth]);

  // Slide left: moves all cards leftward
  const slideLeft = useCallback(() => {
    if (isAnimatingRef.current || cardWidth === 0) return;
    isAnimatingRef.current = true;
    setIsTransitioning(true);
    setDragOffset(0);
    setOffsetMultiplier(-2);
  }, [cardWidth]);

  // When slide transition completes: rearrange products array and reset resting position
  const handleTransitionEnd = () => {
    if (!isAnimatingRef.current) return;

    if (offsetMultiplier === 0) {
      setProducts((prev) => {
        const last = prev[prev.length - 1];
        return [last, ...prev.slice(0, -1)];
      });
    } else if (offsetMultiplier === -2) {
      setProducts((prev) => {
        const first = prev[0];
        return [...prev.slice(1), first];
      });
    }

    setIsTransitioning(false);
    setOffsetMultiplier(-1);
    setDragOffset(0);
    isAnimatingRef.current = false;
  };

  // Continuous auto-play rotation: pauses ONLY when user hovers over cards or drags
  useEffect(() => {
    if (isHovered || isDragging) {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
      return;
    }

    autoPlayTimerRef.current = setInterval(() => {
      if (direction === 'right') {
        slideRight();
      } else {
        slideLeft();
      }
    }, 3500);

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isHovered, isDragging, direction, slideRight, slideLeft]);

  // --- DRAG / SWIPE EVENT HANDLERS ---
  const handlePointerDown = (e) => {
    if (isAnimatingRef.current) return;
    setIsDragging(true);
    dragStartXRef.current = e.clientX;
    hasDraggedRef.current = false;
    setIsTransitioning(false);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const diff = e.clientX - dragStartXRef.current;
    if (Math.abs(diff) > 5) {
      hasDraggedRef.current = true;
    }
    const clampedDiff = Math.max(-cardWidth, Math.min(cardWidth, diff));
    setDragOffset(clampedDiff);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const threshold = 35;
    if (dragOffset > threshold) {
      setDirection('right');
      slideRight();
    } else if (dragOffset < -threshold) {
      setDirection('left');
      slideLeft();
    } else {
      setIsTransitioning(true);
      setDragOffset(0);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 300);
    }
  };

  const handleAdd = (e, product) => {
    e.stopPropagation();
    if (hasDraggedRef.current) return;

    if (onAddToCart) {
      onAddToCart(product, 1);
    }
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  const currentTranslateX =
    cardWidth > 0 ? offsetMultiplier * cardWidth + dragOffset : 0;

  return (
    <section id="best-sellers" className="w-full bg-[#FAF8F5] py-14 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER ROW */}
        <div className="flex items-center justify-between mb-8 pb-3 border-b border-stone-200">
          <h2 className="font-sans font-semibold text-sm sm:text-base text-stone-900">
            پرفروش‌ترین محصولات
          </h2>

          <button
            type="button"
            onClick={() => onNavigate('shop', 'all')}
            className="font-sans font-semibold text-sm text-stone-900 hover:underline underline-offset-4 transition-all cursor-pointer focus:outline-none"
          >
            مشاهده همه ←
          </button>
        </div>

        {/* CAROUSEL VIEWPORT (kept LTR internally so translate3d math stays accurate) */}
        <div
          ref={containerRef}
          dir="ltr"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            if (isDragging) {
              handlePointerUp();
            }
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative w-full overflow-hidden select-none -mx-2.5 px-2.5 ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {/* Animated Carousel Track */}
          <div
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translate3d(${currentTranslateX}px, 0, 0)`,
              transition: isTransitioning
                ? 'transform 700ms cubic-bezier(0.25, 1, 0.5, 1)'
                : 'none',
              willChange: 'transform',
            }}
            className="flex"
          >
            {products.map((product, index) => {
              const isJustAdded = addedId === product.id;
              return (
                <div
                  key={`${product.instanceId || product.id}-${index}`}
                  ref={index === 0 ? cardSampleRef : null}
                  className="w-full sm:w-1/2 md:w-1/3 lg:w-1/5 flex-shrink-0 px-2.5"
                >
                  <div
                    dir="rtl"
                    className="group flex flex-col justify-between bg-white p-3.5 sm:p-4 rounded-xl border border-stone-200/80 shadow-2xs hover:shadow-md transition-shadow duration-200 h-full pointer-events-auto"
                  >
                    <div>
                      {/* Product Photograph */}
                      <div className="w-full aspect-square bg-[#F5F2EC] rounded-lg overflow-hidden flex items-center justify-center select-none group-hover:opacity-95 transition-opacity">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>

                      {/* Product Name */}
                      <h3 className="font-sans font-semibold text-xs sm:text-sm text-stone-900 mt-3.5">
                        {product.name}
                      </h3>

                      {/* Short Description */}
                      <p className="font-sans text-xs text-stone-500 mt-1 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Price & Add to Cart Button */}
                    <div className="flex items-center justify-between mt-4 pt-2">
                      <span className="font-sans font-medium text-xs sm:text-sm text-stone-900">
                        {formatPrice(product.price)}
                      </span>

                      <button
                        type="button"
                        aria-label={`افزودن ${product.name} به سبد خرید`}
                        onClick={(e) => handleAdd(e, product)}
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer shadow-sm ${
                          isJustAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-black hover:bg-stone-800 text-white'
                        }`}
                      >
                        {isJustAdded ? (
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        ) : (
                          <span className="leading-none pb-0.5 select-none text-lg sm:text-xl">+</span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
