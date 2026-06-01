import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "header" | "footer" | "main" | "nav";
};

export function Container({ children, className, as: Tag = "div" }: Props) {
  return <Tag className={cn("container-main", className)}>{children}</Tag>;
}
