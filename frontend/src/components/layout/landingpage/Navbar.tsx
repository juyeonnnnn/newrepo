"use client";
import { useState, useEffect } from "react";
import { IconHeart } from '@tabler/icons-react';  
import { UserIcon } from "@heroicons/react/24/outline"; 
import Logo from "@/components/ui/logo/Logo";
import Button from "@/components/ui/button/RedButton";
import LoginModal from "@/components/ui/modal/LoginModal";


export default function Navbar() {

    const [openModal, setOpenModal] = useState(false);

    useEffect(() => {
        document.body.style.overflow = openModal ? "hidden" : "auto";

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [openModal]);

    return (
        <>
            <nav className="flex w-full h-28.75 px-15 py-8 justify-between items-center bg-background">
                <Logo size = "nav" /> 
            
                <div className="flex items-center gap-4">

                    <IconHeart className="w-7.5 h-7.5 stroke-3 cursor-pointer "/>

                    <Button 
                        size="navbar" 
                        icon={<UserIcon className="w-5 h-5 stroke-2" />}
                        onClick={() => setOpenModal(true)}
                    >
                        Login / Sign Up 
                    </Button>

                </div>
            </nav>

            {openModal && (
                <LoginModal onClose={() => setOpenModal(false)} />
            )}
        </>
    );
}