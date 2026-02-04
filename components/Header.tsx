"use client"
import { Navbar, NavBody, NavItems, NavbarLogo, NavbarButton, MobileNav, MobileNavHeader, MobileNavToggle, MobileNavMenu } from "@/components/ui/resizable-navbar";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { useState } from "react";

const navItems = [
  { name: "Home", link: "#home" },
  { name: "Services", link: "#services" },
  { name: "Projects", link: "#projects" },
  { name: "About", link: "#about" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <Navbar>
      <NavBody className="border border-gray-200 dark:border-gray-800 rounded-2xl shadow-lg mt-3">
        <NavbarLogo />
        <NavItems items={navItems} />
        <div className="relative z-20 ml-auto flex items-center gap-3">
          <AnimatedThemeToggler />
          <div className="h-6 w-px bg-gray-200 dark:bg-gray-700" />
          <NavbarButton href="#contact">Contact</NavbarButton>
        </div>
      </NavBody>
      
      <MobileNav className="border border-gray-200 dark:border-gray-800 rounded-2xl shadow-lg mt-3">
        <MobileNavHeader className="pr-2">
          <NavbarLogo />
          <div className="flex items-center gap-3">
            <AnimatedThemeToggler />
            <MobileNavToggle 
              isOpen={mobileMenuOpen} 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            />
          </div>
        </MobileNavHeader>
        <MobileNavMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)}>
          {navItems.map((item) => (
            <a
              key={item.link}
              href={item.link}
              className="w-full text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <NavbarButton href="#contact" className="w-full">Contact</NavbarButton>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}