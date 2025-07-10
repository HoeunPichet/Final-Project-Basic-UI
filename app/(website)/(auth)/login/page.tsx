import type { JSX } from "react"
import Image from "next/image"
import { AuthHeader } from "@/components/layout/auth-header"
import { LoginForm } from "../_components/login"

export default function LoginPage(): JSX.Element {
  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Header */}
      <div className="relative z-20">
        <AuthHeader />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 sm:px-6 ">
        <div className="w-full max-w-md sm:max-w-lg lg:max-w-xl xl:max-w-2xl">
          <LoginForm />
        </div>
      </div>

      {/* Decorative Images */}
      {/* Bottom Left - Apsara */}
      <div className="absolute bottom-0 left-0 z-0 hidden sm:block">
        <Image
          src="/auth/apsara.svg"
          className="object-cover w-48 sm:w-56 md:w-64 lg:w-80 opacity-90"
          width={680}
          height={680}
          alt="Apsara"
        />
      </div>

      {/* Bottom Right - Angkor */}
      <div className="absolute bottom-0 right-0 z-0">
        <Image
          src="/auth/angkor.svg"
          className="object-cover w-48 sm:w-56 md:w-64 lg:w-80 xl:w-96 h-auto opacity-90"
          width={813}
          height={462}
          alt="Angkor"
        />
      </div>

      {/* Top Right - Romdol */}
      <div className="absolute top-16 sm:top-20 right-4 sm:right-8 lg:right-12 z-0 hidden sm:hidden md:block">
        <Image
          src="/auth/romdol.svg"
          className="object-cover rotate-12 w-16 sm:w-20 md:w-24 lg:w-32 xl:w-36 opacity-80"
          width={140}
          height={140}
          alt="Romdom"
        />
      </div>

      {/* Middle Right - Romdol (Hidden on mobile) */}
      <div className="absolute top-1/2 right-8 lg:right-16 xl:right-20 z-0 hidden md:block">
        <Image
          src="/auth/romdol.svg"
          className="object-cover rotate-6 w-20 md:w-24 lg:w-28 xl:w-32 opacity-70"
          width={140}
          height={140}
          alt="Romdom"
        />
      </div>

      {/* Mobile Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary-50/20 sm:hidden z-0"></div>
    </div>
  )
}
