import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface LogoProps {
  className?: string;
}

const Logo = ({ className = '' }: LogoProps) => {
  // The logo already has the text built in, so we just need to display the image
  return (
    <Link href="/" className={`${className}`}>
      <Image
        src="/images/vntickets-logo.png"
        alt="Vietnam Tickets"
        width={221}
        height={50}
        priority
        className={className}
        style={{ width: 'auto' }} // Allow width to adjust based on height class
      />
    </Link>
  );
};

export default Logo;
