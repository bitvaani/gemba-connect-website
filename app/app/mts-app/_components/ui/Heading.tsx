import { cn } from "../../_lib/cn";
import { forwardRef } from "react";

type HeadingVariant = "display" | "h1" | "h2" | "h3";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  variant?: HeadingVariant;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

const variantClasses: Record<HeadingVariant, string> = {
  display: "text-[clamp(2.5rem,8vw,7rem)] font-bold leading-[0.95] tracking-[-0.03em]",
  h1: "text-[clamp(2rem,5vw,5rem)] font-bold leading-[1.05] tracking-[-0.02em]",
  h2: "text-[clamp(1.5rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.01em]",
  h3: "text-[clamp(1.25rem,2vw,1.5rem)] font-semibold leading-[1.3]",
};

const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ variant = "h1", as, className, children, ...props }, ref) => {
    const Tag = as || (variant === "display" ? "h1" : variant);
    return (
      <Tag
        ref={ref as React.Ref<HTMLHeadingElement>}
        className={cn("text-mts-text-primary", variantClasses[variant], className)}
        {...props}
      >
        {children}
      </Tag>
    );
  }
);
Heading.displayName = "Heading";
export default Heading;
