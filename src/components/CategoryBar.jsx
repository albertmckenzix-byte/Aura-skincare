import React from 'react';
import { Pipette, Gift, Tag } from 'lucide-react';

function BottleIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 2h4" />
      <path d="M12 2v4" />
      <path d="M8 6h8v2H8z" />
      <path d="M7 8h10a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9a1 1 0 0 1 1-1z" />
      <path d="M12 11v4" />
    </svg>
  );
}

function JarIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 8h14a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1z" />
      <path d="M4 8h16v8a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z" />
      <line x1="8" y1="13" x2="16" y2="13" />
    </svg>
  );
}

function TubeIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 2h8v3H8z" />
      <path d="M8 5l-1 12a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3L16 5z" />
      <line x1="8" y1="9" x2="16" y2="9" />
    </svg>
  );
}

function FaceMaskIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2a9 9 0 0 0-9 9c0 5 4 10 9 11 5-1 9-6 9-11a9 9 0 0 0-9-9z" />
      <circle cx="8.5" cy="10" r="1" fill="currentColor" />
      <circle cx="15.5" cy="10" r="1" fill="currentColor" />
      <path d="M9.5 15a3.5 3.5 0 0 0 5 0" />
    </svg>
  );
}

export default function CategoryBar({ onNavigate = () => {} }) {
  const categories = [
    {
      id: 'cleansers',
      label: 'پاک‌کننده‌ها',
      icon: BottleIcon,
    },
    {
      id: 'serums',
      label: 'سرم‌ها',
      icon: (props) => <Pipette {...props} className={`${props.className} stroke-[1.5]`} />,
    },
    {
      id: 'moisturizers',
      label: 'مرطوب‌کننده‌ها',
      icon: JarIcon,
    },
    {
      id: 'sun-care',
      label: 'ضدآفتاب',
      icon: TubeIcon,
    },
    {
      id: 'masks',
      label: 'ماسک‌ها',
      icon: FaceMaskIcon,
    },
    {
      id: 'all',
      label: 'ست‌ها و کیت‌ها',
      icon: (props) => <Gift {...props} className={`${props.className} stroke-[1.5]`} />,
    },
    {
      id: 'new-arrivals',
      label: 'جدیدترین‌ها',
      icon: (props) => <Tag {...props} className={`${props.className} stroke-[1.5]`} />,
    },
  ];

  return (
    <section id="category-bar" className="w-full bg-white border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
        <div className="flex items-center justify-start md:justify-around overflow-x-auto gap-8 sm:gap-10 md:gap-4 pb-2 md:pb-0 scrollbar-none">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.label}
                type="button"
                onClick={() => onNavigate('shop', category.id)}
                className="group flex flex-col items-center justify-center flex-shrink-0 min-w-[76px] sm:min-w-[88px] text-stone-600 hover:text-black transition-colors duration-200 py-1 cursor-pointer focus:outline-none"
              >
                {/* Icon Container with subtle hover animation */}
                <div className="w-10 h-10 flex items-center justify-center mb-2.5 text-stone-700 group-hover:text-black group-hover:-translate-y-0.5 transition-all duration-200">
                  <IconComponent className="w-6 h-6" />
                </div>

                {/* Label with hover underline effect */}
                <span className="font-sans text-xs font-medium text-stone-800 group-hover:text-black group-hover:underline underline-offset-4 decoration-stone-900 transition-all text-center">
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
