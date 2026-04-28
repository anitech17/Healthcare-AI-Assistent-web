"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const linkStyle = (path: string) =>
    `px-4 py-2 rounded ${
      pathname === path ? "bg-black text-white" : "text-gray-700"
    }`;

  return (
    <nav className="flex items-center justify-between p-4 border-b">
      <h1 className="text-xl font-bold">Health AI</h1>

      <div className="flex gap-4">
        <Link href="/" className={linkStyle("/")}>
          Home
        </Link>
        <Link href="/doctors" className={linkStyle("/doctors")}>
          Doctors
        </Link>
        <Link href="/chat" className={linkStyle("/chat")}>
          Chat
        </Link>
      </div>
    </nav>
  );
}