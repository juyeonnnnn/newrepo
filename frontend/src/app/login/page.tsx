'use client'

import { useState } from "react"
import Logo from "@/components/ui/logo/Logo"
import LoginForm from "@/components/forms/LoginForm"
import SignupForm from "@/components/forms/SignupForm"
import VerifyEmail from "@/components/forms/VerifyEmail"

export default function LoginPage() {

    const [view, setView] = useState<"login" | "signup" | "verify">("login")

    return (
    <div className="max-h-screen min-h-screen h-full w-full bg-white flex items-center justify-center">

        <div className="max-w-7xl max-h-200 w-full h-full flex flex-row bg-background2 rounded-3xl py-9 px-12 shadow-2xl gap-8">

        {/* FORM AREA */}
        <div className="flex-1 px-10">

            {/* Logo */}
            <div
                className={`flex items-center mb-6 ${
                view === "verify" ? "justify-start mt-4" : "justify-center"
                }`}
            >
                <Logo size = "login" />
            </div>

          {/* TOGGLE */}
        {view !== "verify" && (
            <div className="flex w-full border-2 border-primary-red rounded-full overflow-hidden">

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
            {view === "login" && <LoginForm />}
            {view === "signup" && <SignupForm onSuccess={() => setView("verify")} />}
            {view === "verify" && <VerifyEmail />}

        </div>

        {/* VIDEO / SIDE PANEL */}
        <div className="flex-1 border bg-gray-200 rounded-xl" />

        </div>
    </div>
    )
}