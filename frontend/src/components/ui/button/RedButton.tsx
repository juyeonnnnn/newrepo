import { ReactNode } from "react";

type ButtonProps = {
    children: ReactNode;
    icon?: ReactNode;
    onClick?: () => void;
    size?: "default" | "navbar";
};

export default function Button({ children, icon, onClick, size = "default", }: ButtonProps) {

    const sizeStyles = {
        default: "gap-4.25 text-[24px]",
        navbar: "gap-3 text-[16px] h-12 w-49"
    };
    return (
        <button
        onClick={onClick}
        className="
            flex items-centerjustify-center
            ${sizeStyles[size]}
            px-10.75 py-5.75
            font-medium font-poppins 
            tracking-tighter
            text-background rounded-[40px]
            bg-primary-red-to-secondary-red

            transition-all duration-200
            hover:opacity-90

            active:gap-2.5
            active:px-20
            active:bg-[linear-gradient(to_right,var(--primary-red), #582021)]

            cursor-pointer
        ">
            {icon && <span>{icon}</span>}
            {children}
        </button>
    )
}

// mouse up: w-240px hug, h-82px hug, gap-17 between icons and the Login/Signup, px-43px py-23px, corner radius 40, primary-red
// mouse down:  w-240px hug, h-82px hug, gap-10 between icons and the Login/Signup, px-80px py-23px, corner radius 40, linear 0% primary-red 100% 582021