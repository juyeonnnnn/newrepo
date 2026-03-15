'use client'
import Image from "next/image";
import google from "@/assets/icons/google.svg";
import { useRouter } from "next/navigation"
import { useState } from "react";
import { EnvelopeIcon, LockClosedIcon, EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";

type Props = {
    onSuccess: () => void
}

export default function SignupForm({ onSuccess }: Props) {
    const router = useRouter()
    const [showPassword, setShowPassword] = useState(false);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)

        const email = formData.get("email")
        const password = formData.get("password")

        console.log({ email, password })

        onSuccess()
    }

    return (
        <form onSubmit={handleSubmit} className="w-full flex flex-col">

        <h1 className="font-sora font-bold text-4xl mt-10">
            Sign Up
        </h1>

        {/* ADMIN LINK */}
        <div className="text-sm font-sora font-medium mt-2 mb-7">
            Sign up as <span className="text-NestUP-green font-medium">Admin</span> instead?{" "}
            <button type="button" className="text-NestUP-green underline cursor-pointer">
                Click here
            </button>
        </div>

        {/* EMAIL */}
        <div className="flex items-center w-full bg-white mb-4 border rounded-xl px-3 py-3 focus-within:ring-2 focus-within:ring-primary-red">
        <EnvelopeIcon className="w-5 h-5 text-black mr-3 stroke-2" />
        <input
            name="email"
            type="email"
            required
            placeholder="E-mail Address"
            className="flex-1 font-inter bg-transparent placeholder:text-NestUP-green outline-none"
        />
        </div>
        <div className="flex items-center w-full bg-white mb-2 border rounded-xl px-3 py-3 focus-within:ring-2 focus-within:ring-primary-red">
        <LockClosedIcon className="w-5 h-5 text-black mr-3 stroke-2" />
        <input
            name="password"
            type={showPassword ? "text" : "password"}
            required
            placeholder="Password"
            className="flex-1 font-inter bg-transparent placeholder:text-NestUP-green outline-none"
        />
        <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="ml-3 text-black"
        >
            {showPassword ? <EyeIcon className="w-5 h-5 stroke-2" /> : <EyeSlashIcon className="w-5 h-5 stroke-2" />}
        </button>
        </div>

        <p className="text-sm text-black font-inter font-normal mb-5">
            Password Reqs
        </p>

        {/* SIGNUP BUTTON */}
        <button
            type="submit"
            className="w-full py-3 bg-primary-red text-white text-2xl font-poppins font-medium rounded-full shadow-md hover:opacity-90 transition"
        >
            Sign Up
        </button>

        {/* DIVIDER */}
        <div className="flex items-center gap-5 my-4">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-sm text-black">OR</span>
            <div className="flex-1 h-px bg-gray-300" />
        </div>

        {/* GOOGLE */}
        <button
            type="button"
            className="w-full py-3 rounded-full text-2xl font-poppins font-medium bg-white text-primary-red shadow-md hover:bg-gray-50 transition flex items-center justify-center gap-3"
        >
        <Image
            src={google}
            alt="Google"
            width={32}
            height={32}
            priority
        />
            <span>Continue with Google</span>
        </button>

        {/* TERMS */}
        <p className="text-xs text-center text-black font-inter font-normal mt-5">
            By creating an account, I accept ___{" "}
            <button type="button" className="text-NestUP-green underline cursor-pointer">
            Terms of Service
            </button>
        </p>

        </form>
    )
}