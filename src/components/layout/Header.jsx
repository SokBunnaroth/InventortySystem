import React from "react";
import { Bell, Settings, LayoutList, Menu } from "lucide-react";

export default function Header({ onMenuClick }) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between lg:justify-end px-4 sm:px-8 gap-4 sm:gap-6 shrink-0">
      <button className="lg:hidden text-gray-600" onClick={onMenuClick}>
        <Menu size={22} />
      </button>

      <div className="flex items-center gap-4 sm:gap-6">
        <Bell size={18} className="text-gray-500 hidden sm:block" />
        <Settings size={18} className="text-gray-500 hidden sm:block" />
        <LayoutList size={18} className="text-gray-500 hidden sm:block" />
        <div className="flex items-center gap-2 sm:border-l border-gray-200 sm:pl-6">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-800 leading-tight">
              Admin Executive
            </p>
            <p className="text-[10px] tracking-wide text-gray-400 font-medium">
              ENTERPRISE TIER
            </p>
          </div>
          <div className="w-8 h-8 rounded-full bg-gray-300 overflow-hidden" />
        </div>
      </div>
    </header>
  );
}