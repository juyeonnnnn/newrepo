// Login: Main Wireframe
'use client';
import { useState } from "react";
import Image from "next/image";
import smile_face from "@/assets/landing_page/smile_face1.svg";

export default function LoginForm() {

    // login/signup toggle
    const [activeTab, setActiveTab] = useState("login");

    return (
        <div className="bg-background min-h-screen flex items-center justify-center">
            
            <div className="flex flex-row bg-white rounded-2xl p-10 shadow-2xl w-[90%] h-175 gap-8">
                
                {/* form */}
                <div className="flex-1 px-20">

                    {/* NESTUP */}
                    <div className="flex justify-center items-center gap-2 mb-10">
                        <Image  
                            src={smile_face}
                            alt="smile_face"
                            width={50}
                            height={10}
                        />
                        <div className="font-bold text-4xl">
                            NESTUP
                        </div>
                    </div>

                    {/* login /Signup toggle */}
                    <div className="flex w-full mb-6 border rounded-full overflow-hidden">

                        <button
                            onClick={() => setActiveTab("login")}
                            className={`flex-1 text-center py-3 font-semibold transition
                            ${
                                activeTab === "login"
                                ? "bg-primary-red text-whiite"
                                : "bg-background text-primary-red"
                            }`} 
                            >
                            Log In
                        </button>
                        <button
                            onClick={() => setActiveTab("signup")}
                            className={`flex-1 text-center py-3 font-semibold transition"
                            ${
                                activeTab === "signup"
                                ? "bg-primary-red text-whiite"
                                : "bg-background text-primary-red"
                            }`}
                            >
                            Sign Up
                        </button>

                    </div>

                    {/* Example conditional content */}
                    {activeTab === "login" ? (
                        <div>Login Form Here</div>
                    ) : (
                        <div>Signup Form Here</div>
                    )}

                    {/* Log in  */}

                    {/* email address textbox */}

                    {/* password textbox */}

                    {/* forgot password link */}

                    {/* log in button */}

                    {/* ----- OR ----- */}

                    {/* Continue with Google */}

                </div>

                {/* video */}
                <div className="flex-1 border bg-gray-200">

                </div>
            </div>
        </div>
    )
}