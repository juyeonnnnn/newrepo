import Link from "next/link";
import { IconHeart } from '@tabler/icons-react';  
import { UserIcon } from "@heroicons/react/24/outline"; 
import Logo from "@/components/ui/logo/Logo";
import Button from "@/components/ui/button/RedButton";


export default function Navbar() {
    return (
        <nav className="flex w-full h-28.75 px-15 py-8 justify-between items-center bg-background">
            
            {/* left side: logo*/}
            <Logo /> 
            
            {/* right side: */}
            <div className="flex items-center gap-4">

                {/* heart icon */}
                <IconHeart className="w-7.5 h-7.5 stroke-3 cursor-pointer "/>

                {/* Login / Sign Up button*/} 
                {/* when clicked -> modal */}
                <Link href="/login">  
                    <Button size="navbar" icon={<UserIcon className="w-5 h-5 stroke-2" />}>
                        Login / Sign Up 
                    </Button>
                </Link>
            </div>

        </nav>
    );
}