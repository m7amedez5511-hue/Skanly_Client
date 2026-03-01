"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiHome,
  FiPlus,
  FiDollarSign,
  FiKey,
  FiLayers,
} from "react-icons/fi";

const menuItems = [
  { name: "أضف وحدتك", href: "/uploadProperty", icon: <FiPlus /> },
  { name: "شقق للبيع", href: "/uploadProperty/propertyForSale", icon: <FiHome /> },
  { name: "شقق للإيجار", href: "/uploadProperty/propertyForRent", icon: <FiKey /> },
  { name: "فلل للبيع", href: "/uploadProperty/villasForSale", icon: <FiLayers /> },
  { name: "فلل للإيجار", href: "/uploadProperty/villasForRent", icon: <FiKey /> },
  { name: "عقار تجاري للبيع", href: "/uploadProperty/commercialPropertyForSale", icon: <FiDollarSign /> },
  { name: "عقار تجاري للإيجار", href: "/uploadProperty/commercialPropertyForRent", icon: <FiDollarSign /> },
];

export default function DrawerRight() { // تغيير الاسم إلى DrawerRight بدلاً من DrawerLeft
  const pathname = usePathname();

  return (
    <aside className="w-[320px] h-full bg-white shadow-lg rounded-xl p-4 flex flex-col justify-between border border-gray-200 hidden lg:block">
      {/* القائمة الرئيسية */}
      <nav className="space-y-2">
        {menuItems.map((item, idx) => {
          const isActive = pathname.startsWith(item.href); // استخدام startsWith بدلاً من ===
          return (
            <Link
              key={idx}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium
                ${isActive ? "bg-blue-500 text-white shadow-md" : "text-gray-700 hover:bg-gray-100"}
              `}
            >
              <span className={`text-lg ${isActive ? "text-white" : "text-blue-500"}`}>
                {item.icon}
              </span>
              <span className="flex-1">{item.name}</span>
              {isActive && (
                <span className="text-xs animate-pulse">←</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* الدعم الفني */}
      <div className="mt-6 text-center text-sm text-gray-500 border-t pt-4">
        لديك استفسار؟{" "}
        <a href="#" className="text-blue-500 font-semibold hover:underline">
          تواصل معنا
        </a>
      </div>
    </aside>
  );
}