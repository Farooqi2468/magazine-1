"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Home, Settings, Users, FileText } from "lucide-react";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: <Home size={20} />, href: "/dashboard" },
    { name: "Articles", icon: <FileText size={20} />, href: "/articles" },
    { name: "Users", icon: <Users size={20} />, href: "/users" },
    { name: "Settings", icon: <Settings size={20} />, href: "/settings" },
  ];

  return (
    <div className={`relative bg-gray-800 text-white transition-all duration-300
        ${collapsed ? "w-20" : "w-64"}`}>
      
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute top-4 bg-gray-600 border border-gray-700 rounded-full p-1 ml-2"
      >
        <Menu size={18} />
      </button>

      <div className="flex items-center gap-2 p-4 border-b border-gray-700">
        <span className="text-xl font-bold ml-10">{!collapsed && "Admin Panel"}</span>
      </div>

      <nav className="mt-4 ml-4 flex flex-col gap-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 p-3 hover:bg-gray-800 transition-colors no-underline text-white"
          >
            {item.icon}
            {!collapsed && <span>{item.name}</span>}
          </Link>
        ))}
      </nav>
    </div>
  );
}
