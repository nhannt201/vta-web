import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

const Logo = ({ className = '' }: LogoProps) => {
  // The logo already has the text built in, so we just need to display the image
  return (
    <Link href="/" className={`${className}`}>
      <Image 
        src="/images/vietnam-tickets-logo.png"
        alt="Vietnam Tickets"
        width={221}
        height={50}
        priority
        style={{ width: 'auto', height: 'auto' }} // Fix aspect ratio by setting both to auto
      />
    </Link>
  );
};

export default Logo;
