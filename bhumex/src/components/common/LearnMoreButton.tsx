// From Uiverse.io by cssbuttons-io - https://uiverse.io/cssbuttons-io/massive-mayfly-74
// MIT License, Copyright (c) cssbuttons-io (cssbuttons.io)
import './LearnMoreButton.css';

interface LearnMoreButtonProps {
  label: string;
  onClick?: () => void;
  className?: string;
}

export default function LearnMoreButton({ label, onClick, className = '' }: LearnMoreButtonProps) {
  return (
    <button
      type="button"
      className={`ui-learn-more${className ? ` ${className}` : ''}`}
      onClick={onClick}
    >
      <span className="ui-circle" aria-hidden="true">
        <span className="ui-icon ui-arrow" />
      </span>
      <span className="ui-button-text">{label}</span>
    </button>
  );
}
