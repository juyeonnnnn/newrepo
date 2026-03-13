import Image from "next/image";
import smile_face from "@/assets/landing_page/smile_face1.svg";

export default function Home() {
    return (
        <div className="w-50 h-11.5 flex items-center -space-x-3">
            <Image  
                src={smile_face}
                alt="smile_face"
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
