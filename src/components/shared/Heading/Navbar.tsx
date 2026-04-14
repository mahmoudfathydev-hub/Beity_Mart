"use client";
import { StickyBanner } from "@/components/ui/sticky-banner";
import {
  Navbar as ResizableNavbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavbarLogo,
  NavbarButton,
} from "@/components/ui/resizable-navbar";

import { useState } from "react";

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", link: "/" },
    { name: "Products", link: "/products" },
    { name: "Categories", link: "/categories" },
    { name: "Career", link: "/career" },
    { name: "Contact", link: "/contact" },
  ];

  return (
    <>
      <StickyBanner
        className="bg-gradient-to-r from-amber-500 to-orange-500 shadow-lg"
        hideOnScroll={false}
      >
        <div className="flex flex-col items-center justify-center space-y-1 md:flex-row md:space-y-0 md:space-x-2">
          <div className="flex items-center space-x-2">
            <span className="text-white font-semibold text-lg">Welcome to</span>
            <span className="text-white font-bold text-xl">Beity Mart</span>
          </div>
          <span className="text-amber-100 text-sm">
            - Your Premium Shopping Destination
          </span>
        </div>
      </StickyBanner>

      <ResizableNavbar>
        <NavBody>
          <NavbarLogo />
          <NavItems items={navItems} />
          <NavbarButton href="/auth/signin">Sign In</NavbarButton>
        </NavBody>

        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            />
          </MobileNavHeader>
          <MobileNavMenu
            isOpen={mobileMenuOpen}
            onClose={() => setMobileMenuOpen(false)}
          >
            {navItems.map((item, idx) => (
              <a
                key={`mobile-link-${idx}`}
                href={item.link}
                className="relative block w-full px-4 py-2 text-neutral-600 dark:text-neutral-300 hover:bg-gray-100 dark:hover:bg-neutral-800 rounded-md"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="mt-4 px-4">
              <NavbarButton href="/auth/signin" className="w-full">
                Sign In
              </NavbarButton>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </ResizableNavbar>
    </>
  );
}

export default Navbar;
