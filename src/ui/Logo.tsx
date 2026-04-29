/**
 * @license
 * MIT - Created by Katje B.V. (Knowledge And Technology Joyfully Engaged)
 */

import React from 'react';

export const Logo = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Head/Body Shape */}
    <path
      d="M30 40 L30 80 Q30 90 40 90 L60 90 Q70 90 70 80 L70 40"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
    />
    {/* Ears */}
    <path
      d="M30 40 L20 20 L45 40"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path
      d="M70 40 L80 20 L55 40"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* The letter K structure */}
    <path
      d="M40 50 L40 80"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <path
      d="M40 65 L60 50"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <path
      d="M40 65 L60 80"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
    />
    {/* Tail */}
    <path
      d="M70 80 Q85 85 90 70 Q95 55 80 50"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);
