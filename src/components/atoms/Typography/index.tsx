import React from "react";

interface TypographyProps {
  children: React.ReactNode;
  className?: string;
  variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "small";
}

const Typography = ({
  children,
  className = "",
  variant = "p",
}: TypographyProps) => {
  const variantClasses = {
    h1: "text-4xl md:text-6xl font-bold",
    h2: "text-3xl md:text-4xl font-bold",
    h3: "text-2xl md:text-3xl font-bold",
    h4: "text-xl md:text-2xl font-semibold",
    h5: "text-lg md:text-xl font-semibold",
    h6: "text-base md:text-lg font-semibold",
    p: "text-base",
    small: "text-sm",
  };

  const Component = variant;

  return (
    <Component className={`${variantClasses[variant]} ${className}`}>
      {children}
    </Component>
  );
};

export default Typography;

export const Title = (props: TypographyProps) => (
  <Typography variant="h1" {...props} />
);
export const Subtitle = (props: TypographyProps) => (
  <Typography variant="h3" {...props} />
);
export const Paragraph = (props: TypographyProps) => (
  <Typography variant="p" {...props} />
);
export const SmallText = (props: TypographyProps) => (
  <Typography variant="small" {...props} />
);
