'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Container from '../ui/Container';

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [hoverPosition, setHoverPosition] = useState({ x: 0, width: 0 });
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Removed unused isHoverVisible state
  const navRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { href: '/', label: 'Home', active: true },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About' },
    { href: '/accounting', label: 'Online Accounting' },
    { href: '/blog', label: 'Blog' },
    { href: '/resources', label: 'Resources' },
    { href: '/contact', label: 'Contact' },
  ];

  // Add scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!navRef.current) return;
    
    const navRect = navRef.current.getBoundingClientRect();
    const mouseX = event.clientX - navRect.left;
    
    // Find the closest navigation item
    const navLinks = navRef.current.querySelectorAll('a') as NodeListOf<HTMLAnchorElement>;
    let closestItem: HTMLAnchorElement | null = null;
    let closestDistance = Infinity;
    
    navLinks.forEach((link) => {
      const linkRect = (link as HTMLAnchorElement).getBoundingClientRect();
      const linkCenter = linkRect.left + linkRect.width / 2 - navRect.left;
      const distance = Math.abs(mouseX - linkCenter);
      
      if (distance < closestDistance) {
        closestDistance = distance;
        closestItem = link;
      }
    });
    
    if (closestItem) {
      const linkRect = (closestItem as HTMLAnchorElement).getBoundingClientRect();
      const relativeLeft = linkRect.left - navRect.left;
      setHoveredItem((closestItem as HTMLAnchorElement).getAttribute('href') || '');
      setHoverPosition({
        x: relativeLeft,
        width: linkRect.width
      });
    }
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 border-gray-200/20 dark:border-gray-800/20 transition-all duration-300 ${
      isScrolled || mobileMenuOpen
        ? 'bg-black/20 backdrop-blur-xl shadow-lg safari-bg-fix' 
        : 'bg-transparent'
    }`}>
      <Container>

        <div className="py-4">
          <div className="inline-flex items-center bg-white/1 backdrop-blur-sm rounded-[25px] px-4 py-2">
            <Link href="/" className="flex items-center">
              <Image
                src="/HeaderLogo.png"
                alt="Genio Logo"
                width={120}
                height={40}
                style={{ height: 'auto', width: 'auto' }}
                className="h-10 w-auto"
                priority
              />
            </Link>
          </div>
        </div>


        <div className="hidden lg:flex items-center justify-between pb-4 gap-6 mt-3 w-full max-w-screen-xl mx-auto">
          <nav 
            ref={navRef}
            className="relative flex items-center flex-1 justify-center space-x-8 bg-white/5 backdrop-blur-sm px-6 rounded-[25px] h-[49px] min-w-0"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Hover indicator */}
            {hoveredItem && (
              <div
                className="absolute top-1/2 -translate-y-1/2 h-[33px] transition-all duration-200 ease-out -z-10"
                style={{
                  left: hoverPosition.x,
                  width: hoverPosition.width,
                }}
              >
                <svg 
                  className="w-full h-full" 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 83 33" 
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path 
                    d="M0 16.5C0 7.3873 7.3873 0 16.5 0H66.5C75.6127 0 83 7.3873 83 16.5C83 25.6127 75.6127 33 66.5 33H16.5C7.38731 33 0 25.6127 0 16.5Z" 
                    fill="url(#paint0_linear_hover)" 
                    fillOpacity="0.25"
                  />
                  <defs>
                    <linearGradient id="paint0_linear_hover" x1="36.2394" y1="4.56348e-08" x2="36.2394" y2="33" gradientUnits="userSpaceOnUse">
                      <stop stopColor="white"/>
                      <stop offset="1" stopColor="white" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            )}
            
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-base lg:text-base md:text-sm sm:text-xs font-rubik font-normal text-center transition-colors px-2 py-2 h-[33px] flex items-center min-w-0 ${
                  item.label === 'Online Accounting'
                    ? 'whitespace-normal break-words max-w-[180px]'
                    : item.label === 'Resources' || item.label === 'Services'
                      ? 'truncate max-w-[120px]'
                      : 'truncate max-w-[100px]'
                } ${
                  item.active
                    ? 'text-white'
                    : 'text-white hover:text-white/80'
                }`}
              >
                {item.active && (
                  <svg 
                    className="absolute inset-0 w-full h-full -z-20" 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 83 33" 
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path 
                      d="M0 16.5C0 7.3873 7.3873 0 16.5 0H66.5C75.6127 0 83 7.3873 83 16.5C83 25.6127 75.6127 33 66.5 33H16.5C7.38731 33 0 25.6127 0 16.5Z" 
                      fill="url(#paint0_linear_1_197)" 
                      fillOpacity="0.25"
                    />
                    <defs>
                      <linearGradient id="paint0_linear_1_197" x1="36.2394" y1="4.56348e-08" x2="36.2394" y2="33" gradientUnits="userSpaceOnUse">
                        <stop stopColor="white"/>
                        <stop offset="1" stopColor="white" stopOpacity="0"/>
                      </linearGradient>
                    </defs>
                  </svg>
                )}
                {item.label}
              </Link>
            ))}
          </nav>


          <div className="bg-white/5 backdrop-blur-sm px-4 py-2 rounded-[25px] h-[49px] flex items-center min-w-0">
            <div className="flex items-center gap-3 w-full">
              <svg
                className="h-4 w-4 text-white flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search..."
                className="flex-1 min-w-0 bg-transparent border-0 focus:outline-none text-white placeholder-white text-base lg:text-base md:text-sm sm:text-xs font-rubik font-normal"
              />
            </div>
          </div>
        </div>


        <button
          className="lg:hidden absolute top-4 right-4 p-2 rounded-lg hover:bg-white/10 text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          <svg
            className="h-6 w-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>


        {mobileMenuOpen && (
          <div className="lg:hidden py-4 h-[100vh]">

            <nav className="bg-black/20 backdrop-blur-lg px-6 py-4 rounded-[25px] mb-4">
              <div className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative text-base font-rubik font-normal text-center transition-colors px-4 py-2 h-[33px] flex items-center rounded-md ${
                      item.active
                        ? 'bg-white/10 text-white'
                        : 'text-white hover:bg-white/5 hover:text-white/80'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>


            <div className="bg-black/20 backdrop-blur-lg px-6 py-2 rounded-[25px] h-[49px] flex items-center">
              <div className="flex items-center gap-3 w-full">
                <svg
                  className="h-4 w-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="Search..."
                  className="flex-1 bg-transparent border-0 focus:outline-none text-white placeholder-white text-base font-rubik font-normal"
                />
              </div>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
};

export default Header;
