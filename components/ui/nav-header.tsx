"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

type CursorPosition = {
  left: number;
  width: number;
  opacity: number;
};

export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "Startseite", href: "#startseite" },
  { label: "Speisekarte", href: "#speisekarte" },
  { label: "Angebote", href: "#angebote" },
  { label: "Über uns", href: "#ueber-uns" },
  { label: "Kontakt", href: "#kontakt" },
];

function NavHeader() {
  const [position, setPosition] = useState<CursorPosition>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  return (
    <nav aria-label="Hauptnavigation" className="w-full overflow-x-auto px-1 py-2">
      <ul
        className="relative mx-auto flex w-max rounded-full border-2 border-black bg-white p-1"
        onMouseLeave={() => setPosition((pv) => ({ ...pv, opacity: 0 }))}
      >
        {navItems.map((item) => (
          <Tab key={item.href} href={item.href} setPosition={setPosition}>
            {item.label}
          </Tab>
        ))}

        <Cursor position={position} />
      </ul>
    </nav>
  );
}

const Tab = ({
  children,
  href,
  setPosition,
}: {
  children: React.ReactNode;
  href: string;
  setPosition: React.Dispatch<React.SetStateAction<CursorPosition>>;
}) => {
  const ref = useRef<HTMLLIElement>(null);

  return (
    <li
      ref={ref}
      onMouseEnter={() => {
        if (!ref.current) return;

        const { width } = ref.current.getBoundingClientRect();
        setPosition({
          width,
          opacity: 1,
          left: ref.current.offsetLeft,
        });
      }}
      className="relative z-10 block cursor-pointer whitespace-nowrap px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white mix-blend-difference md:px-5 md:py-3 md:text-base"
    >
      <a href={href}>{children}</a>
    </li>
  );
};

const Cursor = ({ position }: { position: CursorPosition }) => {
  return (
    <motion.li
      animate={position}
      transition={{ type: "spring", stiffness: 250, damping: 28, mass: 0.7 }}
      className="absolute z-0 h-7 rounded-full bg-black md:h-12"
    />
  );
};

export default NavHeader;