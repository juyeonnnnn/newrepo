import Image from "next/image";
import logo from "@/assets/housing_gallery/smile_face.png";

export default function Logo() {
    return (
        <div className="w-50 h-11.5 flex items-center -space-x-3">
            <Image
                src={logo}
                alt="logo"
                width={45}
                height={40}
                quality={100}
            />

            <div className="w-41 h-10.5 inline-block font-sora font-bold text-[40px] leading-tight tracking-tighter text-center items-start text-nestuplogo-gradient px-0.5">
                NestUP
            </div>
        </div>
    );
}