// app/auth/login/page.tsx → Page propre (fond géré par layout)
'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      {/* === Carte de connexion (fond géré par layout) === */}
      <CardHeader className="space-y-1 pb-8">
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg">
            <Lock className="w-6 h-6 text-white" />
          </div>
        </div>
        <CardTitle className="text-2xl text-center font-bold text-zinc-900 dark:text-zinc-100">
          Connexion
        </CardTitle>
        <CardDescription className="text-center text-zinc-600 dark:text-zinc-400">
          Accédez à votre espace sécurisé
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="email" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-zinc-100 dark:bg-zinc-800">
            <TabsTrigger value="email">Email</TabsTrigger>
            <TabsTrigger value="phone">Téléphone</TabsTrigger>
          </TabsList>

          {/* Connexion par Email */}
          <TabsContent value="email" className="space-y-4 mt-6">
            <div className="space-y-2">
              <Label htmlFor="email">Adresse email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
                <Input
                  id="email"
                  type="email"
                  placeholder="vous@exemple.com"
                  className="pl-10 bg-white/50 dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Mot de passe</Label>
                <Link
                  href="/auth/forgot-password"
                  className="text-xs text-primary hover:underline"
                >
                  Mot de passe oublié ?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="pl-10 pr-10 bg-white/50 dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1 h-8 w-8"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-zinc-500" />
                  ) : (
                    <Eye className="h-4 w-4 text-zinc-500" />
                  )}
                </Button>
              </div>
            </div>

            <Button className="w-full" size="lg">
              Se connecter
            </Button>
          </TabsContent>

          {/* Connexion par Téléphone */}
          <TabsContent value="phone" className="space-y-4 mt-6">
            <div className="space-y-2">
              <Label htmlFor="phone">Numéro de téléphone</Label>
              <Input
                id="phone"
                type="text"
                placeholder="+261 34 00 000 00"
                className="bg-white/50 dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700"
              />
            </div>

            <Button className="w-full" size="lg" variant="outline">
              Envoyer le code OTP
            </Button>

            <p className="text-xs text-center text-zinc-600 dark:text-zinc-400">
              Un code à 6 chiffres vous sera envoyé par SMS
            </p>
          </TabsContent>
        </Tabs>
      </CardContent>

      <CardFooter className="flex flex-col space-y-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
        <div className="text-center text-sm text-zinc-600 dark:text-zinc-400">
          Pas encore de compte ?{" "}
          <Link href="/auth/signup" className="text-primary hover:underline font-medium">
            S'inscrire gratuitement
          </Link>
        </div>

        <div className="flex items-center justify-center gap-4 text-xs text-zinc-500">
          <span>• Sécurisé •</span>
          <span>• RGPD •</span>
          <span>• Chiffrement E2E •</span>
        </div>
      </CardFooter>
    </>
  );
}