import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  shadow?: 'sm' | 'md' | 'lg' | 'xl';
  borderTheme?: 'default' | 'gradient';
  innerStyle?: React.CSSProperties;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = false,
  shadow = 'lg',
  borderTheme = 'default',
  innerStyle,
  ...rest
}) => {
  const shadowClasses = {
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
  };

  const baseClasses = 'backdrop-blur-lg rounded-[50px] border border-gray-200/20';
  const hoverClasses = hover ? 'hover:shadow-xl hover:scale-105 hover:bg-white/15 transition-all duration-300 cursor-pointer' : '';
  const CARD_BORDER = 'linear-gradient(180deg, #96227A 0%, #AB5B9A 46%, #C092AB 100%)';
  const CARD_BG = 'rgba(10, 8, 12, 0.35)';
  const CARD_SHADOW = '0 18px 40px rgba(171, 91, 154, 0.25)';

  if (borderTheme === 'gradient') {
    return (
      <div
        className={`rounded-[50px] ${shadowClasses[shadow]} ${hover ? 'transition-transform duration-300' : ''}`}
        style={{ background: CARD_BORDER, padding: '1px', boxShadow: CARD_SHADOW }}
        {...rest}
      >
        <div
          className={`${baseClasses} ${hoverClasses} ${className}`}
          style={{ borderColor: 'transparent', ...(innerStyle ?? { backgroundColor: CARD_BG }) }}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className={`${baseClasses} ${shadowClasses[shadow]} ${hoverClasses} ${className}`} {...rest}>
      {children}
    </div>
  );
};

export default Card;
