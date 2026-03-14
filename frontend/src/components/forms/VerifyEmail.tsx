'use client'

import { Icon } from "@iconify/react"

export default function VerifyEmail() {
    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    }
    return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">

            {/* FORM AREA */}

                {/* flex 2 : Title */}
                <h1 className="text-4xl font-sora font-bold">
                    Check your e-mail
                </h1>

                {/* flex 3 : description */}
                <p className=" text-gray-600">
                    We&apos;ll send a verification link to your email. Verify your email to continue setting up your{" "}
                    <span className="font-bold">NestUP</span> account and start finding your next nest.
                </p>

                {/* flex 4 : Open Gmail */}
                <button
                    type="button"
                    className="w-full py-3 bg-primary-red text-white font-sora font-semibold rounded-2xl hover:opacity-90 transition"
                >
                    Open Gmail
                </button>

                {/* flex 5 : Reminder */}
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-200">

                    <Icon
                        icon="mdi:information-outline"
                        className="text-gray-500 text-xl mt-0.5"
                    />

                    <p className="text-sm text-gray-600">
                        Please confirm your email address by clicking the link sent to your
                        email. The message may appear in your spam or junk folder.
                    </p>

                </div>

                {/* flex 6 : didn't receive */}
                <p className="text-sm text-gray-600">
                    Didn&apos;t get an email?
                </p>

                {/* flex 7 : resend */}
                <button
                    type="button"
                    className="rounded-full bg-primary-red text-white font-semibold text-center py-3"
                >
                    Resend
                </button>

                {/* flex 8 : countdown */}
                <p className="text-center text-sm text-gray-500">
                    Countdown here
                </p>

    </form>

    )
}