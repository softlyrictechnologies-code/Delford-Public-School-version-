import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

export type ButtonVariant = 'primary' | 'gold' | 'outline' | 'ghost-light';
export type ButtonSize = 'md' | 'lg';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#174B78] text-white hover:bg-[#10375A] shadow-sm focus-visible:outline-2 focus-visible:outline-[#174B78]',
  gold:
    'bg-[#E8B64A] text-[#12263A] font-bold hover:bg-[#f0c25c] shadow-sm focus-visible:outline-2 focus-visible:outline-[#E8B64A]',
  outline:
    'border border-[#174B78]/25 bg-white text-[#174B78] hover:bg-[#FFF9EF] hover:border-[#174B78]/45 focus-visible:outline-2 focus-visible:outline-[#174B78]',
  'ghost-light':
    'border border-white/35 bg-white/12 text-white backdrop-blur-sm hover:bg-white/22 focus-visible:outline-2 focus-visible:outline-[#E8B64A]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-7 py-3 text-sm',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

interface ButtonAsButton
  extends SharedProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> {
  to?: undefined;
  href?: undefined;
}

interface ButtonAsLink extends SharedProps {
  to: string;
  href?: undefined;
}

interface ButtonAsAnchor extends SharedProps {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
}

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

export function Button(props: ButtonProps) {
  const variant = props.variant ?? 'primary';
  const size = props.size ?? 'md';
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${
    props.className ?? ''
  }`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {props.children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        className={classes}
      >
        {props.children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children, type = 'button', ...rest } =
    props as ButtonAsButton;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
