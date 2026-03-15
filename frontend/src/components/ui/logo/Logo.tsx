import Image from "next/image"
import smile_face from "@/assets/landing_page/smile_face1.svg"

type LogoProps = {
    size?: "nav" | "login" | "sidebar"
}

export default function Logo({ size = "nav" }: LogoProps) {

    const sizes = {
    nav: {
        container: "w-50 h-11.5",
        icon: 45,
        iconH: 40,
        text: "text-[40px] w-41 h-14"
    },
    login: {
        container: "w-60",
        icon: 55,
        iconH: 50,
        text: "text-[48px] w-45"
    },
    sidebar: {
        container: "w-50 h-10",
        icon: 65,
        iconH: 60,
        text: "text-[40px] w-41 h-10.5"
    }
    }

    const current = sizes[size]

    return (
        <div className={`${current.container} flex items-center space-x-0.2`}>

        <Image
            src={smile_face}
            alt="smile_face"
            width={current.icon}
            height={current.iconH}
            quality={100}
        />

        <div
            className={`inline-block font-sora font-bold tracking-tighter text-nestuplogo-gradient ${current.text}`}
        >
            NestUP
        </div>

        </div>
    )
}