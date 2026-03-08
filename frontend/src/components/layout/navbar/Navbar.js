import Image from "next/image";
import { Heart } from 'lucide-react';   // npm install lucide-react
import { UserIcon } from "@heroicons/react/24/outline"; // npm install @heroicons/react
import smile_face from"@/assets/landing_page/smile_face.png";

export default function Navbar() {
    return (
        <nav className="w-full flex justify-between items-center px-15 py-8 bg-background">
            
            {/* left side: logo*/}
            <div className="flex">
                <Image  
                    src={smile_face}
                    alt="smile_face"
                    width={50}
                    height={10}
                />
            </div>
            
            {/* right side: */}
            <div className="flex items-center gap-4">

                {/* heart icon */}
                <Heart className="w-30px h-30px stroke-3 cursor-pointer "/>

                {/* Account button - add hover*/} 
                <button className="flex flex-row items-center gap-4 px-6 py-3 font-medium font-poppins text-background rounded-full
                                    bg-primary-red-to-secondary-red"> 
                    <UserIcon className="w-5 h-5 stroke-2 cursor-pointer" />
                    Account 
                </button>

            </div>

        </nav>
    );
}