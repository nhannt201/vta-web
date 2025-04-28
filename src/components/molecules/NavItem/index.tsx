'use client';
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface NavItemProps {
  href: string;
  label: string;
  isActive?: boolean;
}

const NavItem = ({ href, label, isActive = false }: NavItemProps) => {
  return (
    <motion.li whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      <Link
        href={href}
        className={`px-3 py-2 text-sm font-medium rounded-md transition-colors relative ${
          isActive
            ? 'text-white'
            : 'text-gray-300 hover:text-white hover:bg-gray-800'
        }`}
      >
        {label}
        {isActive && (
          <motion.span
            className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500"
            layoutId="underline"
          />
        )}
      </Link>
    </motion.li>
  );
};

export default NavItem;
