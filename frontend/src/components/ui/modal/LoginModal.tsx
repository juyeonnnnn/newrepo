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
        <div className="flex flex-col w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl md:rounded-4xl shadow-xl overflow-hidden">
            {/* red tab */}
            <div className="flex justify-end items-center bg-primary-red h-10 px-4 md:px-6">
                {/* Close Button */}
                <button onClick={onClose} className="cursor-pointer">
                    <Image
                    src={cancel}
                    alt="Close modal"
                    width={20}
                    height={20}
                    className="md:w-6 md:h-6"
                    priority
                    />
                </button>
            </div>
            
            <div className="font-sora font-semibold text-2xl md:text-3xl tracking-[-0.02em] text-center md:text-left px-6 md:px-18 pt-6 md:pt-8">
                Log In or Create an Account
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8 md:px-12 md:py-12">
                <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12">
                    <button 
                        onClick={() => router.push("/login")}
                        onMouseEnter={() => setHovered("student")}
                        onMouseLeave={() => setHovered(null)}
                        className={`
                        group flex flex-col items-center justify-center
                        w-full md:w-80 h-48 md:h-64 gap-4 px-4 py-8
                        bg-white text-black rounded-3xl shadow-xl
                        cursor-pointer transition-all duration-300 hover:scale-105
                        hover:bg-NestUP-blue hover:text-white
                        ${hovered === "manager" ? "md:blur-[2px]" : ""}
                    `}>
                        <Icon
                            icon="mdi:bed"
                            className="text-NestUP-blue group-hover:text-white transition-colors duration-300"
                            width={64}
                            height={64}
                        />
                        <div className="font-poppins font-medium text-xl md:text-2xl text-center">
                            Student/Resident
                        </div>
                    </button>
                    

                    <button 
                        onClick={() => router.push("/login")}
                        onMouseEnter={() => setHovered("manager")}
                        onMouseLeave={() => setHovered(null)}
                        className={`
                        group flex flex-col items-center justify-center
                        w-full md:w-80 h-48 md:h-64 gap-4 px-4 py-8
                        bg-white text-black rounded-3xl shadow-xl
                        cursor-pointer transition-all duration-300 hover:scale-105
                        hover:bg-NestUP-blue hover:text-white
                        ${hovered === "student" ? "md:blur-[2px]" : ""}
                    `}>
                        <Icon
                            icon="mdi:home"
                            className="text-NestUP-blue group-hover:text-white transition-colors duration-300"
                            width={64}
                            height={64}
                        />
                        <div className="font-poppins font-medium text-xl md:text-2xl text-center">
                            Manager/Landlord
                        </div>
                    </button>
                </div>
            </div>
        </div>

    </div>
    );
}