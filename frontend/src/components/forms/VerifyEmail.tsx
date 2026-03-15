'use client'
import Image from "next/image";
import gmail from "@/assets/icons/gmail.svg";
import { InformationCircleIcon } from "@heroicons/react/24/outline";

export default function VerifyEmail() {
    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    }
    return (
    <form onSubmit={handleSubmit} className="flex flex-col">

            {/* FORM AREA */}

                {/* flex 2 : Title */}
                <h1 className="text-4xl font-inter font-bold mb-5">
                    Check your e-mail
                </h1>

                {/* flex 3 : description */}
                <p className=" text-black mb-8 font-inter font-normal leading-5">
                    We&apos;ll send a verification link to your email. Verify your email to continue setting up your{" "}
                    <span className="font-bold">NestUP</span> account and start finding your next nest.
                </p>

                {/* flex 4 : Open Gmail */}
                <button
                    type="button"
                    className="w-full py-4 bg-primary-red text-white font-poppins font-medium text-2xl rounded-lg hover:opacity-90 transition flex items-center justify-center gap-3"
                >
                    <Image
                    src={gmail}
                    alt="Gmail"
                    width={28}
                    height={28}
                    priority
                    />
                    <span>Open Gmail</span>
                </button>
                {/* flex 5 : Reminder */}
                <div className="flex items-start gap-3 p-4 my-10 rounded-lg bg-amber-200 ">

                    <InformationCircleIcon className="w-5 h-5 text-black text-xl my-2 stroke-2"/>

                    <p className="text-sm text-black font-inter font-normal">
                        Please confirm your email address by clicking the link sent to your
                        email. The message may appear in your spam or junk folder.
                    </p>

                </div>

                {/* flex 6 : didn't receive */}
                <p className="text-sm text-black mb-2 font-inter font-normal">
                    Didn&apos;t get an email?
                </p>

                {/* flex 7 : resend */}
                <button
                    type="button"
                    className="rounded-full bg-primary-red text-white font-poppins font-medium text-center py-3"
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