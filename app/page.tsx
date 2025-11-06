// app/page.tsx → Avec Header fixe + blur + menu + vidéo fixe
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ArrowRight, Zap, Shield, Users, Globe, Sparkles, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Fonctionnalités", href: "#features" },
    { label: "Tarifs", href: "#pricing" },
    { label: "Sécurité", href: "#security" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* === HEADER FIXE avec blur + opacity === */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 dark:bg-black/80 backdrop-blur-xl shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className={`flex items-center gap-2 transition-all duration-300 ${
                scrolled ? "text-zinc-900 dark:text-zinc-100" : "text-white"
              }`}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                <span className="text-white font-bold text-xs">VA</span>
              </div>
              <span className="font-bold text-lg">Votre App</span>
            </Link>

            {/* Menu Desktop */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    scrolled
                      ? "text-zinc-700 dark:text-zinc-300 hover:text-primary"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex items-center gap-3 ml-4">
                <Button asChild size="sm" variant="ghost" className={scrolled ? "" : "text-white hover:text-white/80"}>
                  <Link href="/auth/login">Connexion</Link>
                </Button>
                <Button asChild size="sm">
                  <Link href="/auth/signup">Inscription</Link>
                </Button>
              </div>
            </nav>

            {/* Menu Mobile */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className={scrolled ? "text-zinc-900 dark:text-zinc-100" : "text-white"}
                >
                  {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-white/95 dark:bg-black/95 backdrop-blur-xl">
                <div className="flex flex-col gap-6 mt-8">
                  <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                      <span className="text-white font-bold text-xs">VA</span>
                    </div>
                    <span className="font-bold text-lg">Votre App</span>
                  </Link>
                  <nav className="flex flex-col gap-4">
                    {navItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-lg font-medium text-zinc-700 dark:text-zinc-300 hover:text-primary"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                  <div className="flex flex-col gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                    <Button asChild variant="outline" size="lg">
                      <Link href="/auth/login">Connexion</Link>
                    </Button>
                    <Button asChild size="lg">
                      <Link href="/auth/signup">Inscription</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* === FOND VIDÉO FIXE === */}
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
        </video>

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/55" />
        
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

      {/* === Hero Section === */}
      <section className="relative min-h-screen flex items-center justify-center bg-transparent pt-20">
        <div className="relative container mx-auto px-4 py-20 sm:py-24 text-center max-w-4xl z-10">
          <div className="flex flex-col items-center">
            <Badge 
              variant="secondary" 
              className="mb-6 animate-in slide-in-from-bottom duration-500 bg-white/30 backdrop-blur-lg border-white/50 text-white text-sm px-4 py-1.5 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              Nouvelle version disponible
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white drop-shadow-md animate-in slide-in-from-bottom duration-700">
              Bienvenue sur <span className="text-primary/90">Votre App</span>
            </h1>
            
            <p className="mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-white/85 drop-shadow-sm animate-in slide-in-from-bottom duration-700 delay-100 leading-relaxed font-light">
              Une plateforme moderne, sécurisée et performante pour gérer tous vos projets avec élégance et efficacité.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-in slide-in-from-bottom duration-700 delay-200">
              <Button asChild size="lg" className="group bg-white/95 text-black hover:bg-white/85 shadow-xl backdrop-blur-sm px-8 py-6 text-base font-medium">
                <Link href="/auth/signup">
                  Commencer gratuitement
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              
              <Button asChild size="lg" variant="outline" className="bg-white/10 text-white/90 border-white/40 hover:bg-white/20 hover:text-white backdrop-blur-sm px-8 py-6 text-base font-medium">
                <Link href="/auth/login">
                  Se connecter
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* === Features Section === */}
      <section id="features" className="relative py-24 sm:py-32 bg-white/95 dark:bg-black/95 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
              Pourquoi choisir notre plateforme ?
            </h2>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-light">
              Des fonctionnalités puissantes conçues pour booster votre productivité
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Performance ultra-rapide",
                description: "Technologie Next.js 14 avec rendu côté serveur et hydratation optimisée",
                color: "from-amber-400/80 to-orange-500/80"
              },
              {
                icon: Shield,
                title: "Sécurité renforcée",
                description: "Authentification OTP, chiffrement des données et conformité RGPD",
                color: "from-emerald-400/80 to-teal-500/80"
              },
              {
                icon: Users,
                title: "Collaboration en temps réel",
                description: "Travaillez à plusieurs sur les mêmes projets sans conflits",
                color: "from-indigo-400/80 to-blue-500/80"
              }
            ].map((feature, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-zinc-200/50 dark:border-zinc-800/50 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} p-3 mb-4 group-hover:scale-105 transition-transform duration-300 shadow-md`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl text-zinc-800 dark:text-zinc-100">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-zinc-600 dark:text-zinc-400 font-light">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* === CTA Section === */}
      <section className="py-24 sm:py-32 bg-gradient-to-r from-primary/5 via-primary/8 to-primary/5 dark:from-primary/10 dark:via-primary/15 dark:to-primary/10">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto text-center border-primary/10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-3xl sm:text-4xl text-zinc-800 dark:text-zinc-100">
                Prêt à transformer votre workflow ?
              </CardTitle>
              <CardDescription className="text-lg mt-4 text-zinc-600 dark:text-zinc-400 font-light">
                Rejoignez des milliers d'utilisateurs qui font déjà confiance à notre plateforme
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <Button asChild size="lg" className="group bg-primary/90 hover:bg-primary/80 text-white shadow-lg">
                  <Link href="/auth/signup">
                    Créer un compte gratuit
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                
                <Button asChild size="lg" variant="outline" className="border-primary/30 text-primary hover:bg-primary/5">
                  <Link href="/demo">
                    Voir la démo
                    <Globe className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              
              <p className="mt-8 text-sm text-zinc-600 dark:text-zinc-400 font-light">
                Aucune carte bancaire requise • Essai gratuit de 14 jours
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* === Footer === */}
      <footer className="border-t border-zinc-200/50 dark:border-zinc-800/50 bg-white/90 dark:bg-black/90 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            {[
              { title: "Produit", links: ["Fonctionnalités", "Tarifs", "Sécurité", "API"] },
              { title: "Entreprise", links: ["À propos", "Blog", "Carrières", "Presse"] },
              { title: "Support", links: ["Centre d'aide", "Contact", "Statut", "Guides"] },
              { title: "Légal", links: ["Confidentialité", "Conditions", "Cookies", "Licences"] }
            ].map((column, index) => (
              <div key={index}>
                <h3 className="font-semibold text-zinc-800 dark:text-zinc-100 mb-4">
                  {column.title}
                </h3>
                <ul className="space-y-2">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        href="#" 
                        className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-primary/80 transition-colors font-light"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-zinc-200/50 dark:border-zinc-800/50">
            <p className="text-sm text-zinc-600 dark:text-zinc-400 font-light">
              © 2025 Votre App. Tous droits réservés.
            </p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              {['Twitter', 'GitHub', 'LinkedIn'].map((social) => (
                <Link 
                  key={social}
                  href="#" 
                  className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-primary/80 transition-colors font-light"
                >
                  {social}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}