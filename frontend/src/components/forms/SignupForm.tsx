'use client'
import { useRouter } from "next/navigation"

type Props = {
    onSuccess: () => void
}

export default function SignupForm({ onSuccess }: Props) {

    const router = useRouter()

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)

        const email = formData.get("email")
        const password = formData.get("password")

        console.log({ email, password })

        onSuccess()
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

        <h1 className="font-sora font-bold text-4xl">
            Sign Up
        </h1>

        {/* ADMIN LINK */}
        <div className="text-sm font-sora">
            Sign up as <span className="text-NestUP-green font-semibold">Admin</span> instead?{" "}
            <button type="button" className="text-NestUP-green underline">
                Click here
            </button>
        </div>

        {/* EMAIL */}
        <input
            name="email"
            type="email"
            required
            placeholder="E-mail Address"
            className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-primary-red"
        />

        {/* PASSWORD */}
        <input
            name="password"
            type="password"
            required
            placeholder="Password"
            className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-primary-red"
        />

        <p className="text-sm text-primary-red">
            Password Req
        </p>

        {/* SIGNUP BUTTON */}
        <button
            type="submit"
            className="w-full py-3 bg-primary-red text-white font-sora font-semibold rounded-full hover:opacity-90 transition"
        >
            Sign Up
        </button>

        {/* DIVIDER */}
        <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-sm text-gray-500">OR</span>
            <div className="flex-1 h-px bg-gray-300" />
        </div>

        {/* GOOGLE */}
        <button
            type="button"
            className="w-full py-3 border rounded-full hover:bg-gray-50 transition"
        >
            Continue with Google
        </button>

        {/* TERMS */}
        <p className="text-xs text-center text-gray-600 font-sora">
            By creating an account, I accept the{" "}
            <button type="button" className="text-NestUP-green underline">
            Terms of Service
            </button>
        </p>

        </form>
    )
}