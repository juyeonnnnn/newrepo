'use client'

import { useState } from "react"
import Logo from "@/components/ui/logo/Logo"
import LoginForm from "@/components/forms/LoginForm"
import SignupForm from "@/components/forms/SignupForm"

export default function LoginPage() {

    const [activeTab, setActiveTab] = useState<"login" | "signup">("login")

    return (
    <div className="bg-white min-h-screen flex items-center justify-center">

        <div className="flex flex-row bg-background w-[90%] h-175 rounded-2xl p-10 shadow-2xl gap-8">

        {/* FORM AREA */}
        <div className="flex-1 px-20">

            {/* Logo */}
            <div className="flex justify-center items-center mb-10">
                <Logo />
            </div>

          {/* TOGGLE */}
            <div className="flex w-full mb-8 border rounded-full overflow-hidden">

            <button
                onClick={() => setActiveTab("login")}
                className={`flex-1 py-3 font-sora font-bold transition
                ${activeTab === "login"
                    ? "bg-primary-red text-white"
                    : "bg-background text-primary-red"}
                `}>
                    Log In
            </button>

            <button
                onClick={() => setActiveTab("signup")}
                className={`flex-1 py-3 font-sora font-bold transition
                ${activeTab === "signup"
                    ? "bg-primary-red text-white"
                    : "bg-background text-primary-red"}
                `}>
                    Sign Up
            </button>

            </div>

            {/* FORM SWITCH */}
            {activeTab === "login" ? <LoginForm /> : <SignupForm />}

        </div>

        {/* VIDEO / SIDE PANEL */}
        <div className="flex-1 border bg-gray-200 rounded-xl" />

        </div>
    </div>
    )
}