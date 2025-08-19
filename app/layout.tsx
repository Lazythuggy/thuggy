import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
title: "THUGGY – Donnez. Progressez. Jouez.",
description: "Plateforme de dons avec récompense en tokens THUG, carte façon jeu vidéo, leaderboard, stats et actualités.",
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="fr">
<body>{children}</body>
</html>
);
}