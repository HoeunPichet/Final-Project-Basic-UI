"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import type { ReactNode } from "react"
import Link from "next/link"
import { Lock, ArrowRight } from "lucide-react"
import { useTranslations } from "next-intl"
import { cn } from "@/lib/utils" // Assuming a utility for className concatenation

interface PermissionProps {
  triggerButton?: ReactNode
  variant?: "card" | "split" | "floating" | "glassmorphism" | "neumorphism" | "neon"
}

export function Permission({ triggerButton, variant = "card" }: PermissionProps) {
  const t = useTranslations("permissionPopup")

  // Define variant-specific styles
  const variantStyles = {
    card: "bg-white border-0 shadow-xl",
    split: "bg-gradient-to-r from-white to-gray-100 border-0 shadow-lg",
    floating: "bg-white border-0 shadow-2xl translate-y-[-10px]",
    glassmorphism: "bg-white/10 backdrop-blur-lg border-0 shadow-md",
    neumorphism: "bg-gray-100 shadow-[inset_4px_4px_8px_#d1d5db,4px_4px_8px_#ffffff] border-0",
    neon: "bg-black border-2 border-neon-blue shadow-neon",
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        {triggerButton || (
          <Button
            variant="outline"
            className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg bg-transparent"
            aria-label="Open permission dialog"
          >
            {t("bookNow", { defaultMessage: "Book now" })}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent
        className={cn(
          "w-[95vw] max-w-sm mx-auto rounded-xl p-0 overflow-hidden",
          variantStyles[variant]
        )}
      >
        <div className="p-6 text-center">
          {/* Icon Circle */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Lock className="w-10 h-10  text-primary-700" size={60}/>
          </div>

          {/* Header */}
          <DialogHeader className="text-center mb-8">
            <DialogTitle className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              {t("title", { defaultMessage: "Sign in required" })}
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-sm sm:text-base leading-relaxed">
              {t("description", {
                defaultMessage:
                  "Please sign in or create an account to continue booking.",
              })}
            </DialogDescription>
          </DialogHeader>

          {/* Action Buttons */}
          <div className="flex flex-col gap-5 mb-6">
            <Link href="/login">
              <Button
                className="w-full bg-primary-700 hover:bg-primary-800 text-white font-semibold py-3 sm:py-4 rounded-lg transition-all duration-200 hover:shadow-lg text-sm sm:text-base"
                aria-label="Sign in"
              >
                <span>{t("loginButton", { defaultMessage: "Sign in" })}</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
              </Button>
            </Link>

            <Link href="/register">
              <Button
                variant="outline"
                className="w-full border-2 border-gray-200 text-gray-700 hover:bg-gray-300 hover:border-gray-300 font-medium py-3 sm:py-4 rounded-lg transition-all duration-200 text-sm sm:text-base bg-transparent"
                aria-label="Create account"
              >
                {t("registerButton", { defaultMessage: "Create account" })}
              </Button>
            </Link>
          </div>

          {/* Additional Info */}
          <p className="text-xs sm:text-sm text-gray-500">
            {t("additionalInfo", {
              defaultMessage:
                "Need help? Contact our support team for assistance.",
            })}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}