'use client';

import React from 'react';

interface BrandLogoProps {
  size?: number;
}

export default function BrandLogo({ size = 38 }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0, display: 'block' }}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="var(--accent)" />
      <path
        d="M20 15H35C41.2 15 45 18.2 45 23.2C45 26.7 42.9 29.3 39.6 30.4C43.7 31.4 46.5 34.4 46.5 39C46.5 44.6 42.1 48.5 35.4 48.5H20V15ZM26.8 28.4H34.1C37.1 28.4 38.8 26.9 38.8 24.4C38.8 21.9 37.1 20.5 34.1 20.5H26.8V28.4ZM26.8 42.9H34.8C38.2 42.9 40.1 41.2 40.1 38.4C40.1 35.6 38.2 33.9 34.8 33.9H26.8V42.9Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
