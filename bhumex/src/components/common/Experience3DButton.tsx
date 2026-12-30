/*
 * From Uiverse.io by AlimurtuzaCodes - https://uiverse.io/AlimurtuzaCodes/average-liger-0
 * MIT License, Copyright (c) AlimurtuzaCodes (Alimurtuza)
 */
import type { CSSProperties } from 'react';
import './Experience3DButton.css';

interface Experience3DButtonProps {
  label?: string;
  onClick?: () => void;
  style?: CSSProperties;
  className?: string;
  plain?: boolean;
}

export default function Experience3DButton({
  label = 'Experience in 3D',
  onClick,
  style,
  className = '',
  plain = false,
}: Experience3DButtonProps) {
  return (
    <button
      type="button"
      className={`uiverse-exp3d-btn${plain ? ' uiverse-exp3d-btn--plain' : ''}${className ? ` ${className}` : ''}`}
      onClick={onClick}
      style={style}
    >
      <svg
        height="17"
        width="17"
        viewBox="0 0 24 24"
        className="uiverse-exp3d-sparkle"
        aria-hidden="true"
      >
        <path d="M10,21.236,6.755,14.745.264,11.5,6.755,8.255,10,1.764l3.245,6.491L19.736,11.5l-6.491,3.245ZM18,21l1.5,3L21,21l3-1.5L21,18l-1.5-3L18,18l-3,1.5ZM19.333,4.667,20.5,7l1.167-2.333L24,3.5,21.667,2.333,20.5,0,19.333,2.333,17,3.5Z" />
      </svg>
      <span className="uiverse-exp3d-text">{label}</span>
    </button>
  );
}
