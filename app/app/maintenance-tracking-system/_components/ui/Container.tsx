import { cn } from "../../_lib/cn";
import { forwardRef } from "react";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  wide?: boolean;
}

const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, wide, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "mx-auto w-full px-[var(--spacing-gutter)]",
        wide ? "max-w-[1440px]" : "max-w-[1200px]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);
Container.displayName = "Container";
export default Container;
