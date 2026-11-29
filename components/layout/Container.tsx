
import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div
      className={className}
      style={{
        width: "100%",
        maxWidth: "66rem",
        marginInline: "auto",
        paddingInline: "clamp(1rem, 3vw, 2rem)",
        boxSizing: "border-box",
      }}
    >
      {children}
    </div>
  );
}
