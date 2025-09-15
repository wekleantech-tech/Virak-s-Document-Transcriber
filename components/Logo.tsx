import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      className={className}
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Virak's Document Transcriber Logo"
    >
      <path
        d="M4 4H18.1429L22 22L25.8571 4H40V14.6667H32.7143V40H25.8571V27.3333L22 40L18.1429 27.3333V40H11.2857V14.6667H4V4Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default Logo;