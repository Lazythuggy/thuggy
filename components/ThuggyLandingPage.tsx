"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Menu, Music2, Pause, Play, Copy, ExternalLink, ChevronRight, Trophy, HeartHandshake, Globe2, Gift, BarChart3, Video } from "lucide-react";
import ReactQRCode from "react-qr-code";
import Button from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";


const TOKEN_SYMBOL = "THUG";
const TOTAL_WORLDS = 100;
const INITIAL_WORLDS = 100; // afficher les 5 premiers pour commencer


// 🔁 À REMPLACER par tes vraies adresses / liens
const DONATION_ENDPOINTS = {
usdc_base_address: "0x7C9A88019BE6bA43b407A0d4195Dd8c3997d93ce",
btc_address: "bc1qgwmyzs8uvq8czmuvagk4gjxrlyrs6tjk032hs5",
sol_address: "5TwVVCQJBayKQV8oicJ59Vvk2BD4ZwRPXAzcN3XGF3hm",
bnb_address: "0x7C9A88019BE6bA43b407A0d4195Dd8c3997d93ce",
nft_instructions_url: "https://example.com/how-to-donate-nfts",
paypal_link: "https://www.paypal.com/donate?hosted_button_id=YOUR_BUTTON_ID"
};


const initialLeaderboard = [
{ rank: 1, name: "0xC4f...92A", amount: 2500, currency: "USDC" },
{ rank: 2, name: "@Mira", amount: 1800, currency: "USDC" },
{ rank: 3, name: "0x7bF...11c", amount: 1000, currency: "USDC" },
{ rank: 4, name: "@K-Lee", amount: 640, currency: "USDC" },
{ rank: 5, name: "0x19a...e52", amount: 420, currency: "USDC" }
];


const initialNews = [
{ id: "vid1", title: "Présentation de THUGGY", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
{ id: "vid2", title: "Roadmap – Monde 1 à 5", url: "https://www.youtube.com/embed/oHg5SJYRHA0" }
];


function useCountUp(target: number, durationMs = 1500) {
const [value, setValue] = useState(0);
useEffect(() => {
let start: number | null = null;
const step = (ts: number) => {
if (!start) start = ts;
const p = Math.min(1, (ts - start) / durationMs);
setValue(Math.floor(p * target));
if (p < 1) requestAnimationFrame(step);
};
const raf = requestAnimationFrame(step);
return () => cancelAnimationFrame(raf);
}, [target, durationMs]);
return value;
}


function formatNumber(n: number) {
return new Intl.NumberFormat("fr-FR").format(n);
}


function scrollToId(id: string) {
const el = document.getElementById(id);
if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}


type WorldNode = { id: number; label: string; achieved?: boolean };
function buildWorlds(count: number): WorldNode[] {
return Array.from({ length: count }, (_, i) => ({ id: i + 1, label: `Monde ${i + 1}`, achieved: i < 2 }));
}


async function copy(text: string) {
try {
await navigator.clipboard.writeText(text);
alert("Adresse copiée dans le presse-papiers");
} catch {
prompt("Copiez l'adresse:", text);
}
}


export default function ThuggyLandingPage() {
const [menuOpen, setMenuOpen] = useState(false);
const [playing, setPlaying] = useState(false);
const audioRef = useRef<HTMLAudioElement>(null);


const worlds = useMemo(() => buildWorlds(INITIAL_WORLDS), []);
const totalDonations = useCountUp(75240);
const stepsDone = 2;
const donorsCount = useCountUp(384);
const progressPct = Math.min(100, Math.round((stepsDone / TOTAL_WORLDS) * 100));


useEffect(() => {
const a = audioRef.current;
if (!a) return;
if (playing) {
a.play().catch(() => {});
} else {
a.pause();
}
}, [playing]);


const navItems = [
{ id: "concept", label: "Concept" },
{ id: "map", label: "La carte" },
{ id: "leaderboard", label: "Classement" },
{ id: "stats", label: "Statistiques" },
{ id: "donate", label: "Donner" },
{ id: "news", label: "Actualités" }
];


return (
  <div className="min-h-screen bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950 text-neutral-100">
{/* === Navbar === */}
<header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-neutral-900/60 border-b border-white/10">
<div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
<motion.div className="flex items-center gap-3" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
<div className="relative h-9 w-9 md:h-10 md:w-10">
<Image src="/thuggy.png" alt="Thuggy logo" fill priority sizes="40px" className="object-contain" />
</div>
<span className="text-2xl font-extrabold tracking-widest bg-clip-text text-transparent bg-[linear-gradient(90deg,#22d3ee,40%,#a78bfa,60%,#f472b6)]">THUGGY</span>
</motion.div>
<div className="flex items-center gap-3">
<Button aria-label="toggle music" onClick={() => setPlaying(p => !p)}>
<Music2 className="h-5 w-5" />
</Button>
<Button variant="ghost" aria-label="menu" onClick={() => setMenuOpen(o => !o)}>
<Menu className="h-6 w-6" />
</Button>
</div>
</div>
{menuOpen && (
<div className="border-t border-white/10">
<div className="max-w-7xl mx-auto px-4 py-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
{navItems.map(item => (
<Button key={item.id} variant="ghost" className="justify-start" onClick={() => { scrollToId(item.id); setMenuOpen(false); }}>
{item.label}
</Button>
))}
</div>
</div>
)}
</header>


{/* === Hero === */}
<section className="relative overflow-hidden">
<div className="max-w-7xl mx-auto px-4 py-20 md:py-28">
<motion.div
className="flex items-center gap-6"
initial={{ opacity: 0, y: 15 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
>
<motion.div
className="relative h-28 w-28 md:h-36 md:w-36"
animate={{ y: [0, -6, 0] }}
transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
>
<Image src="/thuggy.png" alt="Thuggy" fill priority sizes="144px" className="object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)]" />
</motion.div>
<div>
<h1 className="text-5xl md:text-7xl font-black leading-tight">
<span className="inline-block bg-clip-text text-transparent bg-[conic-gradient(at_top_left,theme(colors.cyan.400),theme(colors.violet.400),theme(colors.pink.400),theme(colors.cyan.400))]">THUGGY</span>{" "}
<span className="text-neutral-300">— Donnez. Progressez. Jouez.</span>
</h1>
<p className="mt-6 text-neutral-300 text-lg max-w-2xl">
Un site fluide, animé et beau pour propulser {TOKEN_SYMBOL}. Votre don alimente la quête : 90% pour l'objet de l'étape en cours, 10% vers la liquidité {TOKEN_SYMBOL}.
</p>
<div className="mt-8 flex flex-wrap items-center gap-3">
<Button onClick={() => scrollToId("donate")}>
<Gift className="mr-2 h-4 w-4" /> Faire un don maintenant
</Button>
<Button variant="outline" onClick={() => scrollToId("concept")}>
En savoir plus <ChevronRight className="ml-2 h-4 w-4" />
</Button>
</div>
</div>
</motion.div>
</div>
<div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-30 bg-cyan-500/40" />
<div className="pointer-events-none absolute bottom-0 -left-24 h-96 w-96 rounded-full blur-3xl opacity-20 bg-fuchsia-500/40" />
</section>


{/* === Concept === */}
<section id="concept" className="py-16 md:py-24">
<CardTitle className="flex items-center gap-2 text-2xl"><Globe2 className="h-6 w-6" /> La progression</CardTitle>
</CardHeader>
<CardContent>
<div className="space-y-2">
<div className="flex items-center justify-between text-sm text-neutral-300">
<span>Étapes réalisées</span>
<span>{stepsDone}/{TOTAL_WORLDS} ({progressPct}%)</span>
</div>
<div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
<div className="h-full bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400" style={{ width: `${progressPct}%` }} />
</div>
</div>
<div className="mt-6 grid grid-cols-3 gap-3 text-center">
<Card className="bg-black/20">
<CardContent className="p-4">
<div className="text-xs text-neutral-400">Total des dons</div>
<div className="text-2xl font-bold">{formatNumber(totalDonations)} USDC</div>
</CardContent>
</Card>
<Card className="bg-black/20">
<CardContent className="p-4">
<div className="text-xs text-neutral-400">Donateurs</div>
<div className="text-2xl font-bold">{formatNumber(donorsCount)}</div>
</CardContent>
</Card>
<Card className="bg-black/20">
<CardContent className="p-4">
<div className="text-xs text-neutral-400">Étapes</div>
<div className="text-2xl font-bold">{stepsDone}/{TOTAL_WORLDS}</div>
</CardContent>
</Card>
</div>
</CardContent>
</Card>
</div>
</section>


{/* === Map === */}
<section id="map" className="py-16 md:py-24">
<td className="py-3 px-4 font-semibold">#{row.rank}</td>
<td className="py-3 px-4">{row.name}</td>
<td className="py-3 px-4">{formatNumber(row.amount)} {row.currency}</td>
</tr>
))}
</tbody>
</table>
</CardContent>
</Card>
</div>
</section>


{/* === Stats === */}
<section id="stats" className="py-16 md:py-24">
<div className="max-w-7xl mx-auto px-4">
<h2 className="text-3xl font-extrabold mb-6 flex items-center gap-2"><BarChart3 className="h-7 w-7" /> Statistiques</h2>
<div className="grid md:grid-cols-3 gap-6">
<Card>
<CardHeader>
<CardTitle>Total des dons</CardTitle>
</CardHeader>
<CardContent>
<div className="text-5xl font-black">{formatNumber(totalDonations)} <span className="text-2xl">USDC</span></div>
</CardContent>
</Card>
<Card>
<CardHeader>
<CardTitle>Donateurs</CardTitle>
</CardHeader>
<CardContent>
<div className="text-5xl font-black">{formatNumber(donorsCount)}</div>
</CardContent>
</Card>
<Card>
<CardHeader>
<CardTitle>Étapes</CardTitle>
</CardHeader>
<CardContent>
<div className="text-5xl font-black">{stepsDone}/{TOTAL_WORLDS}</div>
</CardContent>
</Card>
</div>
</div>
</section>


{/* === Donate === */}
<section id="donate" className="py-16 md:py-24">
</div>
</div>
</CardContent>
</Card>
</TabsContent>


<TabsContent value="btc" className="mt-6"><WalletCard chainLabel="BTC" address={DONATION_ENDPOINTS.btc_address} explorerUrl={`https://mempool.space/address/${DONATION_ENDPOINTS.btc_address}`} warning="Envoyez uniquement du BTC (réseau Bitcoin)." /></TabsContent>
<TabsContent value="sol" className="mt-6"><WalletCard chainLabel="SOL" address={DONATION_ENDPOINTS.sol_address} explorerUrl={`https://explorer.solana.com/address/${DONATION_ENDPOINTS.sol_address}`} warning="Envoyez uniquement du SOL (réseau Solana)." /></TabsContent>
<TabsContent value="bnb" className="mt-6"><WalletCard chainLabel="BNB" address={DONATION_ENDPOINTS.bnb_address} explorerUrl={`https://bscscan.com/address/${DONATION_ENDPOINTS.bnb_address}`} warning="Envoyez uniquement du BNB (BSC)." /></TabsContent>


<TabsContent value="nft" className="mt-6">
<Card>
<CardHeader>
<CardTitle>Donner un NFT</CardTitle>
</CardHeader>
<CardContent className="space-y-4 text-neutral-300">
<p>Merci ! Veuillez transférer votre NFT vers l'adresse USDC/Base ci-dessus (si compatible) ou contactez-nous pour une adresse dédiée.</p>
<div className="flex gap-2">
<Button onClick={() => window.open(DONATION_ENDPOINTS.nft_instructions_url, "_blank", "noopener")}>Guide de donation NFT <ExternalLink className="ml-2 h-4 w-4" /></Button>
</div>
</CardContent>
</Card>
</TabsContent>


<TabsContent value="paypal" className="mt-6">
<Card>
<CardHeader>
<CardTitle>Donner via PayPal</CardTitle>
</CardHeader>
<CardContent className="space-y-4">
<p className="text-neutral-300">Cliquez ci-dessous pour ouvrir la page PayPal sécurisée.</p>
<Button className="h-12 text-base" onClick={() => window.open(DONATION_ENDPOINTS.paypal_link, "_blank", "noopener")}>Ouvrir PayPal <ExternalLink className="ml-2 h-5 w-5" /></Button>
</CardContent>
</Card>
</TabsContent>
</Tabs>
</div>
</section>


{/* === News === */}
<section id="news" className="py-16 md:py-24">
))}
</div>
</div>
</section>


{/* === Footer === */}
<footer className="border-t border-white/10">
<div className="max-w-7xl mx-auto px-4 py-10 text-sm text-neutral-400 flex flex-col md:flex-row items-center justify-between gap-4">
<div>© {new Date().getFullYear()} THUGGY — Tous droits réservés.</div>
<div className="flex items-center gap-3">
<a className="hover:text-white" href="#concept">Concept</a>
<a className="hover:text-white" href="#donate">Donner</a>
<a className="hover:text-white" href="#news">Actualités</a>
</div>
</div>
</footer>


{/* Audio : utilise le fichier local /public/thuggy.mp3 */}
<audio ref={audioRef} loop src="/thuggy.mp3" />


{/* Floating music control */}
<div className="fixed bottom-6 right-6">
<Button size="icon" className="rounded-full shadow-xl" onClick={() => setPlaying(p => !p)} aria-label="toggle music">
{playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
</Button>
</div>
</div>
);
}


function WalletCard({ chainLabel, address, explorerUrl, warning }: { chainLabel: string; address: string; explorerUrl: string; warning?: string; }) {
return (
<Card>
<CardHeader><CardTitle>Adresse {chainLabel}</CardTitle></CardHeader>
<CardContent className="grid md:grid-cols-2 gap-6 items-center">
<div className="space-y-4">
<div className="font-mono break-all text-sm bg-black/40 rounded-xl p-3">{address}</div>
<div className="flex gap-2">
<Button onClick={() => copy(address)}><Copy className="mr-2 h-4 w-4" /> Copier</Button>
<Button variant="outline" onClick={() => window.open(explorerUrl, "_blank", "noopener")}>Voir sur l'explorateur <ExternalLink className="ml-2 h-4 w-4" /></Button>
</div>
{warning && <p className="text-neutral-300 text-sm">{warning}</p>}
</div>
<div className="flex justify-center">
<div className="bg-white p-4 rounded-xl">
<ReactQRCode value={address} size={168} />
</div>
</div>
</CardContent>
</Card>
);
}