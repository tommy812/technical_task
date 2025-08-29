import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  design?: 'gradient-pill' | 'outline-pill';

  color?: 'charcoal' | 'white' | 'violet' | 'slate';
  children: React.ReactNode;
  href?: string;
  className?: string;
  style?: React.CSSProperties;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  design = 'gradient-pill',
  color = 'white',
  children,
  href,
  className = '',
  style,
  ...props
}) => {
  // Common pill shape and font
  const pillBase =
    'rounded-full inline-flex items-center justify-center font-rubik font-normal whitespace-nowrap ' +
    'transition-all duration-200 focus:outline-none focus:ring-2 px-0 py-0';

  const sizes = {
    sm: 'text-sm w-[120px] h-[36px]',
    md: 'text-base w-[150px] h-[40px]',
    lg: 'text-[25px] w-[180px] h-[45px]',
  };

  // color maps
  const gradients: Record<NonNullable<ButtonProps['color']>, string> = {
    // matches the wireframe button
    charcoal: 'linear-gradient(180deg, #4B4B4B 0%, #2C2C2C 100%)',
    // original white pill
    white: 'linear-gradient(180deg, #FFFFFF 0%, #DEDBFF 100%)',
    // optional brand tint
    violet: 'linear-gradient(180deg, #B350A5 0%, #7C2E7E 100%)',
    // soft slate
    slate: 'linear-gradient(180deg, #F5F7FF 0%, #E6ECFF 100%)',
  };

  const textColor: Record<NonNullable<ButtonProps['color']>, string> = {
    charcoal: 'text-white',
    white: 'text-gray-900',
    violet: 'text-white',
    slate: 'text-gray-900',
  };

  // Design variants
  const designs = {
    'gradient-pill': `border-none shadow-none focus:ring-[#DEDBFF] ${textColor[color]}`,
    'outline-pill': 'border border-white bg-transparent shadow-none focus:ring-white text-white hover:bg-white/10',
  } as const;

  // Inline styles for gradient pill
  const gradientStyle =
    design === 'gradient-pill'
      ? {
          background: gradients[color],
          boxShadow: 'none',
          borderRadius: '9999px',
          fontFamily: 'Rubik, sans-serif',
          fontWeight: 400,
          fontSize: size === 'lg' ? '25px' : size === 'md' ? '18px' : '16px',
          lineHeight: 'normal',
          padding: 0,
          cursor: 'pointer',
          ...style,
        }
      : style;

  const classes = [pillBase, sizes[size], designs[design], className].join(' ');

  if (href) {
    return (
      <a href={href} className={classes} style={gradientStyle}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} style={gradientStyle} {...props}>
      {children}
    </button>
  );
};

export default Button;
