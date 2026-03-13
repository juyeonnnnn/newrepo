import React from "react";
import Link from "next/link";

type HousingCardProps = {
  id: number;
  name: string;
  type: string;
  components: string;
  price: number;
  ratings: number;
};

export default function HousingCard({
  id,
  name,
  type,
  components,
  price,
  ratings,
}: HousingCardProps) {
  return (
    <Link href={`/housing/${id}`} className="block">

      <div className="bg-white aspect-square rounded-3xl shadow-md overflow-hidden flex flex-col hover:shadow-lg transition">

        {/* IMAGE AREA */}
        <div className="relative flex-1 bg-gray-300 flex items-center justify-between px-3">

          <button className="text-gray-600 text-xl">{'<'}</button>
          <button className="text-gray-600 text-xl">{'>'}</button>

        </div>

        {/* INFO */}
        <div className="p-3 bg-white">

          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-sm truncate text-black">{name}</h3>
            <span className="text-sm font-medium text-black">⭐ {ratings}</span>
          </div>

          <p className="text-xs text-gray-600">{type}</p>
          <p className="text-xs text-gray-500">{components}</p>

          {/* PRICE */}
          <p className="text-sm font-semibold mt-1 text-black">
            ₱{price.toLocaleString()}/month
          </p>

        </div>

      </div>

    </Link>
  );
}