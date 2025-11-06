// app/auth/layout.tsx → Mis à jour pour fond vidéo fixe + design cohérent
'use client';

import { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* === FOND VIDÉO FIXE (identique à la page d'accueil et login) === */}
      <div className="fixed inset-0 -z-20">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center scale-150 sm:scale-125 md:scale-110 lg:scale-100"
          poster="/video.gif"
        >
          <source src="/background-video.mp4" type="video/mp4" />
          <source src="/background-video.webm" type="video/webm" />
          Votre navigateur ne supporte pas la vidéo HTML5.
        </video>

        {/* Overlay doux */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/55" />
        
        {/* Grille subtile */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgb(255 255 255) 1px, transparent 1px),
              linear-gradient(to bottom, rgb(255 255 255) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            maskImage: 'radial-gradient(ellipse at center, transparent 30%, black)',
          }}
        />
      </div>

      {/* === Contenu centré === */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo avec micro-interaction */}
          <div className="flex justify-center mb-8">
            <Link 
              href="/" 
              className="group flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:-rotate-1"
            >
              <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:rotate-6">
                <div className="absolute inset-0 rounded-2xl bg-white/20 animate-ping-slow" />
                <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <span className="text-primary font-bold text-xs">VA</span>
                </div>
              </div>
              <span className="text-xl font-bold text-white drop-shadow-md">
                Votre App
              </span>
            </Link>
          </div>

          {/* Carte avec entrée fluide */}
          <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-xl supports-[backdrop-filter]:bg-white/90 dark:bg-zinc-900/95 dark:supports-[backdrop-filter]:bg-zinc-900/90 overflow-hidden animate-fade-up">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/80 via-primary to-primary/60 animate-shimmer" />
            {children}
          </Card>

          {/* Bouton retour */}
          <div className="mt-6 text-center">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="text-white/80 hover:text-white hover:bg-white/10 backdrop-blur-sm transition-all duration-200 hover:scale-105"
            >
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour à l'accueil
              </Link>
            </Button>
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-white/70 mt-8 animate-fade-in">
            © 2025 <span className="font-medium">Votre App</span>. Sécurisé • RGPD • Chiffrement E2E
          </p>
        </div>
      </div>
    </>
  );
}