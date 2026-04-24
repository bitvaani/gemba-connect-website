import { cn } from "../../_lib/cn";
import { forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  href?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-mts-accent text-white hover:bg-mts-accent-light border border-mts-accent hover:shadow-lg hover:shadow-mts-accent/20 hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "bg-transparent text-mts-text-primary border border-mts-border-light hover:bg-mts-surface-3 hover:border-mts-text-muted hover:-translate-y-0.5 active:translate-y-0",
  ghost:
    "bg-transparent text-mts-text-secondary hover:text-mts-text-primary border border-transparent",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", className, href, children, ...props }, ref) => {
    const classes = cn(
      "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mts-accent",
      variantClasses[variant],
      className
    );
    if (href) return <a href={href} className={classes}>{children}</a>;
    return <button ref={ref} className={classes} {...props}>{children}</button>;
  }
);
Button.displayName = "Button";
export default Button;
