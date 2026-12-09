import type { ButtonHTMLAttributes } from 'react';
import { buClass } from './runtime';
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'accent' | 'success' | 'quiet';
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: 'xs' | 'sm' | 'md' };
const variants: Record<ButtonVariant, string> = { primary: 'bg-ink text-canvas hover:opacity-90', secondary: 'bg-surface text-ink shadow-btn hover:bg-inset', ghost: 'bg-hover-2 text-ink hover:bg-line-strong', accent: 'bg-accent text-white hover:bg-accent-ink', success: 'bg-green text-white', quiet: 'text-ink hover:bg-hover' };
const sizes = { xs: 'h-7 rounded-full px-2.5 text-[12px] leading-none gap-1', sm: 'h-[27px] px-3 text-[13px] leading-none rounded-full gap-1.5', md: 'px-4 py-[9px] text-sm leading-none rounded-full gap-2' };
export function buttonVariants({ variant = 'secondary', size = 'md' }: Pick<Props, 'variant' | 'size'> = {}) { return buClass(`inline-flex items-center justify-center font-medium select-none transition-[transform,background-color,opacity] duration-150 active:scale-[0.96] disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]}`); }
export function Button({ variant, size, className, type = 'button', ...props }: Props) { return <button type={type} className={`${buttonVariants({ variant, size })} ${buClass(className)}`} {...props} />; }
