"use client"

import React, { useState } from "react";
import Link from "next/link";

export function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="bg-white shadow-sm border-b">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Top">
                <div className="w-full py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="text-xl font-semibold text-gray-900">
                            {/* Simple text logo — replace with Image if needed */}
                            Magazine
                        </Link>
                        <div className="hidden md:flex items-center space-x-4">
                            <Link href="/" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                                Home
                            </Link>
                            <Link href="/about" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                                About
                            </Link>
                            <Link href="/articles" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                                Articles
                            </Link>
                            <Link href="/contact" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                                Contact
                            </Link>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-2">
                            <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                                Log in
                            </Link>
                            <Link
                                href="/signup"
                                className="ml-2 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
                            >
                                Sign up
                            </Link>
                        </div>

                        {/* Mobile menu button */}
                        <button
                            type="button"
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 md:hidden focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                            aria-controls="mobile-menu"
                            aria-expanded={open}
                            onClick={() => setOpen((s) => !s)}
                        >
                            <span className="sr-only">Open main menu</span>
                            {!open ? (
                                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile menu, show/hide based on menu state. */}
                <div className={`${open ? "block" : "hidden"} md:hidden`} id="mobile-menu">
                    <div className="pt-2 pb-3 space-y-1">
                        <Link href="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">
                            Home
                        </Link>
                        <Link href="/about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">
                            About
                        </Link>
                        <Link href="/articles" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">
                            Articles
                        </Link>
                        <Link href="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">
                            Contact
                        </Link>
                        <div className="mt-3 border-t border-gray-100 pt-4">
                            <Link href="/login" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">
                                Log in
                            </Link>
                            <Link href="/signup" className="mt-1 block px-3 py-2 rounded-md text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700">
                                Sign up
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}
