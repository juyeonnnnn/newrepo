'use client'

import { useState } from "react"
import Logo from "@/components/ui/logo/Logo"
import LoginForm from "@/components/forms/LoginForm"
import SignupForm from "@/components/forms/SignupForm"
import VerifyEmail from "@/components/forms/VerifyEmail"

export default function LoginPage() {

    const [view, setView] = useState<"login" | "signup" | "verify">("login")

    return (
    <div className="min-h-screen w-full bg-white flex items-center justify-center p-4 md:p-8">
        <div className="max-w-7xl w-full h-full lg:h-[calc(100vh-4rem)] flex flex-col lg:flex-row bg-background2 rounded-3xl py-6 px-6 md:py-9 md:px-12 shadow-2xl gap-8 overflow-y-auto lg:overflow-hidden">
        {/* FORM AREA */}
        <div className="flex-1 w-full max-w-md mx-auto lg:max-w-none lg:px-10 flex flex-col justify-center">
            {/* Logo */}
            <div
                className={`flex items-center mb-6 lg:mb-8 ${
                view === "verify" ? "justify-start mt-4" : "justify-center"
                }`}
            >
                <Logo size = "login" />
            </div>
          {/* TOGGLE */}
        {view !== "verify" && (
            <div className="flex w-full border-2 border-primary-red rounded-full overflow-hidden shrink-0">
            <button
                onClick={() => setView("login")}
                className={`flex-1 py-3 font-sora font-semibold transition
                ${view === "login"
                    ? "bg-primary-red text-white"
                    : "bg-white text-primary-red"}
                `}>
                    Log In
            </button>
            <button
                onClick={() => setView("signup")}
                className={`flex-1 py-3 font-sora font-semibold transition
                ${view === "signup"
                    ? "bg-primary-red text-white"
                    : "bg-white text-primary-red"}
                `}>
                    Sign Up
            </button>
            </div>
        )}
            {/* FORM SWITCH */}
            <div className="flex-1 overflow-y-auto no-scrollbar">
                {view === "login" && <LoginForm />}
                {view === "signup" && <SignupForm onSuccess={() => setView("verify")} />}
                {view === "verify" && <VerifyEmail />}
            </div>
        </div>
        {/* VIDEO / SIDE PANEL */}
        <div className="hidden lg:flex flex-1 border bg-gray-200 rounded-xl" />
        </div>
    </div>
    )
}