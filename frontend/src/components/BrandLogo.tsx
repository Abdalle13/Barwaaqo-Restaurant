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
      <rect width="64" height="64" rx="16" fill="var(--accent)" />
      <rect
        x="6"
        y="6"
        width="52"
        height="52"
        rx="12"
        stroke="#FFFFFF"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />
      <path
        d="M21 17H34.5C39.2 17 42.5 19.7 42.5 23.8C42.5 26.8 40.6 29 37.8 30C41.4 31 44 33.7 44 37.5C44 42.2 40.2 45.5 34.8 45.5H21V17ZM26.5 28H33.5C35.8 28 37.2 26.8 37.2 24.8C37.2 22.8 35.8 21.6 33.5 21.6H26.5V28ZM26.5 40.9H34.2C36.9 40.9 38.5 39.5 38.5 37.1C38.5 34.7 36.9 33.2 34.2 33.2H26.5V40.9Z"
        fill="#FFFFFF"
      />
      <circle cx="47.5" cy="16.5" r="2.5" fill="#FFFFFF" fillOpacity="0.85" />
    </svg>
  );
}
