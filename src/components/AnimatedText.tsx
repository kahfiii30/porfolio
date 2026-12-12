import { ReactNode, ElementType } from "react";

export default function AnimatedText({
  text,
  className = "",
  as: Tag = "h1",
}: {
  text: string;
  className?: string;
  as?: ElementType;
  delay?: number;
}) {
  return <Tag className={className}>{text}</Tag>;
}

export function FadeIn({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return <div className={className}>{children}</div>;
}
