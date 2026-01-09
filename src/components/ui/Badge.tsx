interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "red" | "dark";
  className?: string;
}

const variantStyles = {
  default: "bg-jsl-gray-light text-jsl-charcoal",
  red: "bg-jsl-red/10 text-jsl-red",
  dark: "bg-jsl-charcoal text-white",
};

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}


