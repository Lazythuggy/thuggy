"use client";
import * as React from "react";
import { cn } from "@/lib/utils";


type TabsCtx = {
value: string;
setValue: (v: string) => void;
};
const Ctx = React.createContext<TabsCtx | null>(null);


export function Tabs({ defaultValue, children, className }: { defaultValue: string; children: React.ReactNode; className?: string; }) {
const [value, setValue] = React.useState(defaultValue);
return (
<Ctx.Provider value={{ value, setValue }}>
<div className={className}>{children}</div>
</Ctx.Provider>
);
}


export function TabsList({ className, children }: { className?: string; children: React.ReactNode; }) {
return (
<div className={cn("inline-grid gap-1 rounded-2xl bg-white/5 p-1", className)}>{children}</div>
);
}


export function TabsTrigger({ value, children }: { value: string; children: React.ReactNode; }) {
const ctx = React.useContext(Ctx)!;
const active = ctx.value === value;
return (
<button
onClick={() => ctx.setValue(value)}
className={cn(
"px-4 py-2 text-sm rounded-xl transition border",
active ? "bg-white text-neutral-900 border-white" : "text-white/80 border-transparent hover:bg-white/10"
)}
>
{children}
</button>
);
}


export function TabsContent({ value, children, className }: { value: string; children: React.ReactNode; className?: string; }) {
const ctx = React.useContext(Ctx)!;
if (ctx.value !== value) return null;
return <div className={className}>{children}</div>;
}