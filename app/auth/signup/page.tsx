// app/auth/signup/page.tsx → Inscription avec force du mot de passe + OTP
'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mail, Lock, Eye, EyeOff, Check, X, User, Phone } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  // Force du mot de passe
  const getPasswordStrength = (pwd: string) => {
    let strength = 0;
    if (pwd.length >= 8) strength += 20;
    if (/[a-z]/.test(pwd)) strength += 20;
    if (/[A-Z]/.test(pwd)) strength += 20;
    if (/[0-9]/.test(pwd)) strength += 20;
    if (/[^A-Za-z0-9]/.test(pwd)) strength += 20;
    return strength;
  };

  const strength = getPasswordStrength(password);
  const strengthLabel = strength < 40 ? "Faible" : strength < 70 ? "Moyen" : strength < 100 ? "Fort" : "Très fort";
  const strengthColor = strength < 40 ? "bg-red-500" : strength < 70 ? "bg-yellow-500" : strength < 100 ? "bg-green-500" : "bg-emerald-500";

  // Gestion OTP
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    // Auto-focus
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  return (
    <>
      <CardHeader className="space-y-1 pb-8">
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg">
            <User className="w-6 h-6 text-white" />
          </div>
        </div>
        <CardTitle className="text-2xl text-center font-bold text-zinc-900 dark:text-zinc-100">
          Créer un compte
        </CardTitle>
        <CardDescription className="text-center text-zinc-600 dark:text-zinc-400">
          Inscrivez-vous en 30 secondes
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="email" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-zinc-100 dark:bg-zinc-800">
            <TabsTrigger value="email">Email</TabsTrigger>
            <TabsTrigger value="phone">Téléphone</TabsTrigger>
          </TabsList>

          {/* Inscription par Email */}
          <TabsContent value="email" className="space-y-5 mt-6">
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
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 bg-white/50 dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1 h-8 w-8"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4 text-zinc-500" /> : <Eye className="h-4 w-4 text-zinc-500" />}
                </Button>
              </div>

              {/* Barre de force */}
              {password && (
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-600 dark:text-zinc-400">Force du mot de passe</span>
                    <Badge variant="outline" className={`text-xs ${strength < 40 ? "text-red-600" : strength < 70 ? "text-yellow-600" : "text-green-600"}`}>
                      {strengthLabel}
                    </Badge>
                  </div>
                  <Progress value={strength} className="h-2">
                    <div className={`h-full rounded-full transition-all duration-300 ${strengthColor}`} style={{ width: `${strength}%` }} />
                  </Progress>
                  <div className="flex flex-wrap gap-2 text-xs text-zinc-500">
                    {[
                      { check: password.length >= 8, label: "8+ caractères" },
                      { check: /[a-z]/.test(password), label: "Minuscule" },
                      { check: /[A-Z]/.test(password), label: "Majuscule" },
                      { check: /[0-9]/.test(password), label: "Chiffre" },
                      { check: /[^A-Za-z0-9]/.test(password), label: "Symbole" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-1">
                        {item.check ? <Check className="w-3 h-3 text-green-600" /> : <X className="w-3 h-3 text-red-400" />}
                        <span className={item.check ? "text-green-600" : "text-red-400"}>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Button className="w-full" size="lg" onClick={() => setOtpSent(true)}>
              Créer mon compte
            </Button>
          </TabsContent>

          {/* Inscription par Téléphone + OTP */}
          <TabsContent value="phone" className="space-y-5 mt-6">
            <div className="space-y-2">
              <Label htmlFor="phone">Numéro de téléphone</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+261 34 00 000 00"
                  className="pl-10 bg-white/50 dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700"
                />
              </div>
            </div>

            {!otpSent ? (
              <Button className="w-full" size="lg" variant="outline" onClick={() => setOtpSent(true)}>
                Envoyer le code OTP
              </Button>
            ) : (
              <>
                <div className="space-y-2">
                  <Label>Code OTP (6 chiffres)</Label>
                  <div className="flex gap-2 justify-center">
                    {otp.map((digit, index) => (
                      <Input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        className="w-12 h-12 text-center text-lg font-semibold bg-white/50 dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-center text-zinc-600 dark:text-zinc-400">
                    Un code à 6 chiffres a été envoyé au +261 34 ••• •• 00
                  </p>
                </div>

                <Button className="w-full" size="lg">
                  Vérifier et s'inscrire
                </Button>

                <Button variant="ghost" size="sm" className="w-full text-xs">
                  Renvoyer le code (59s)
                </Button>
              </>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>

      <CardFooter className="flex flex-col space-y-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
        <div className="text-center text-sm text-zinc-600 dark:text-zinc-400">
          Déjà un compte ?{" "}
          <Link href="/auth/login" className="text-primary hover:underline font-medium">
            Se connecter
          </Link>
        </div>

        <p className="text-xs text-center text-zinc-500">
          En vous inscrivant, vous acceptez nos{" "}
          <Link href="/legal/cgu" className="underline hover:text-primary">
            Conditions d'utilisation
          </Link>{" "}
          et notre{" "}
          <Link href="/legal/privacy" className="underline hover:text-primary">
            Politique de confidentialité
          </Link>
          .
        </p>
      </CardFooter>
    </>
  );
}