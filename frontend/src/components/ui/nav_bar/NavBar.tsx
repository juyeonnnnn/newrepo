import Link from "next/link";
import { Heart, UserIcon, Search } from "lucide-react";
import Logo from "../nest_logo/Logo";

export default function Navbar(){
  return (
    <nav className="w-full flex items-center justify-between px-10 py-4 bg-[#FDFCF8]">

      {/* ================= LEFT SIDE ================= */}
      <div className="flex items-center gap-6">
          <Logo />
      </div>

      {/* ================= CENTER ================= */}
      <div className="flex-1 flex justify-center px-10">

        <div className="flex items-center bg-white rounded-full px-4 py-2 w-[450px] shadow-sm">

          <input
            type="text"
            placeholder="Search near Raymundo, Agapita, or Grove..."
            className="flex-1 outline-none text-black"
          />

          <button className="bg-[#7D9D74] p-2 rounded-full text-white">
            <Search className="w-4 h-4" />
          </button>

        </div>

      </div>


      {/* ================= RIGHT SIDE ================= */}
      <div className="flex items-center gap-6">
        <Heart className="w-6 h-6 stroke-2 cursor-pointer text-black" />
        <Link href="/login">
          <button
            className="flex items-center gap-2 px-5 py-2 rounded-full
                       bg-primary-red-to-secondary-red text-white font-medium"
          >
            <UserIcon className="w-4 h-4" />
            Account
          </button>
        </Link>

      </div>

    </nav>
  );
}