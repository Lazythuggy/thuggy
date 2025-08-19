"use client";
import * as React from "react";
import { cn } from "@/lib/utils";


type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
variant?: "default" | "secondary" | "outline" | "ghost";
size?: "default" | "sm" | "lg" | "icon";
};


export default function Button({
className,
variant = "default",
size = "default",
...props
}: ButtonProps) {
const base =
"inline-flex items-center justify-center gap-2 rounded-2xl font-medium transition active:translate-y-[1px] disabled:opacity-50 disabled:pointer-events-none shadow-sm";
const variants = {
default: "bg-white text-neutral-900 hover:bg-neutral-200",
secondary: "bg-neutral-800 text-white hover:bg-neutral-700",
outline: "border border-white/20 text-white hover:bg-white/10",
ghost: "text-white hover:bg-white/10",
} as const;
const sizes = {
default: "h-10 px-4 text-sm",
sm: "h-8 px-3 text-sm",
lg: "h-11 px-5 text-base",
icon: "h-10 w-10",
} as const;


return (
<button className={cn(base, variants[variant], sizes[size], className)} {...props} />
);
}