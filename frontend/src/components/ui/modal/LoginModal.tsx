import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import cancel from "@/assets/icons/cancel.svg";
import { Icon } from "@iconify/react";

type ModalProps = {
    onClose: () => void;
};

export default function LoginModal({ onClose }: ModalProps) {

    const [hovered, setHovered] = useState<"student" | "manager" | null>(null);

    const router = useRouter();

    return (
    <div className="fixed inset-0 flex items-center justify-center bg-background/60 backdrop-blur-sm z-50 px-4">

        {/* Modal Box */}
        <div className="flex flex-col w-full max-w-260 h-150 bg-white rounded-4xl shadow-xl overflow-hidden">

            {/* red tab */}
            <div className=" flex justify-end items-center bg-primary-red h-16.25 px-6">
                {/* Close Button */}
                <button onClick={onClose} className="cursor-pointer">
                    <Image
                    src={cancel}
                    alt="Close modal"
                    width={24}
                    height={24}
                    priority
                    />
                </button>
            </div>
            
            <div className="font-sora font-semibold text-[48px] leading-12 tracking-[-0.02em] text-left px-12 pt-10">
                Log In or Create an Account
            </div>

            <div className="flex-1 flex justify-center items-center gap-15 px-12">
                <button 
                    onClick={() => router.push("/login")}
                    onMouseEnter={() => setHovered("student")}
                    onMouseLeave={() => setHovered(null)}
                    className={`
                    group flex flex-col items-center justify-center
                    w-87.5 h-62.5 gap-4.25 px-37.5 py-5.75
                    bg-white text-black rounded-[35px] shadow-2xl
                    cursor-pointer transition-all duration-200 hover:scale-105
                    hover:bg-NestUP-blue hover:text-white
                    ${hovered === "manager" ? "blur-[2px]" : ""}
                `}>
                    <Icon
                        icon="mdi:bed"
                        className="text-NestUP-blue group-hover:text-white"
                        width={141}
                        height={141}
                    />
                    <div className="font-poppins font-medium text-2xl justify-center">
                        Student/Resident
                    </div>
                </button>
                

                <button 
                    onClick={() => router.push("/login")}
                    onMouseEnter={() => setHovered("manager")}
                    onMouseLeave={() => setHovered(null)}
                    className={`
                    group flex flex-col items-center justify-center
                    w-87.5 h-62.5 gap-4.25 px-37.5 py-5.75
                    bg-white text-black rounded-[35px] shadow-2xl
                    cursor-pointer transition-all duration-200 hover:scale-105
                    hover:bg-NestUP-blue hover:text-white
                    ${hovered === "student" ? "blur-[2px]" : ""}
                `}>
                    <Icon
                        icon="mdi:home"
                        className="text-NestUP-blue group-hover:text-white"
                        width={141}
                        height={141}
                    />
                    <div className="font-poppins font-medium text-2xl justify-center">
                        Manager/Landlord
                    </div>
                </button>
            </div>

        </div>

    </div>
    );
}