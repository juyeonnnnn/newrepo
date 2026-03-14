'use client';

import React from "react";
import { CreditCard, ArrowRight } from "lucide-react";

interface Bill {
  id: string;
  property: string;
  amount: string;
  type: string;
}

export default function BillsDueWidget() {
  const bills: Bill[] = [
    { id: "1", property: "Apple Place", amount: "₱12,500", type: "Electricity" },
    { id: "2", property: "Banana House", amount: "₱8,200", type: "Water" },
    { id: "3", property: "Cherry Dorm", amount: "₱5,000", type: "Internet" }
  ];

  return (
    <div className="bg-white rounded-[2rem] p-6 lg:p-7 shadow-sm border border-gray-50 border-t-4 border-t-primary-red">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg lg:text-xl font-bold font-sora text-[#171717]">Bills Due Today</h3>
        <div className="bg-primary-red/10 text-primary-red p-2 rounded-xl">
          <CreditCard size={20} />
        </div>
      </div>

      <div className="space-y-4">
        {bills.map((bill) => (
          <div key={bill.id} className="flex items-center justify-between group cursor-pointer">
            <div className="min-w-0">
              <h4 className="font-bold text-sm text-[#171717] font-sora truncate">{bill.property}</h4>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{bill.type}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm font-bold text-primary-red">{bill.amount}</p>
              <ArrowRight size={14} className="ml-auto text-gray-300 group-hover:text-primary-red transition-colors" />
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-8 py-3 rounded-xl bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest hover:bg-primary-red hover:text-white transition-all">
        View All Portfolio Billing
      </button>
    </div>
  );
}
