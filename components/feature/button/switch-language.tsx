"use client";
import { ArrowDown2 } from "iconsax-reactjs";
import Image from "next/image";
import React, { useState, useTransition, useRef, useEffect } from "react";
import { useLocale } from "next-intl";

type SupportedLanguage = "en" | "kh" | "ko";
type DisplayLanguage = "Khmer(KH)" | "English(UK)" | "한국어(KR)";
type SwitchLanguageProps = {
    color?: string | null;
};

export const SwitchLanguage: React.FC<SwitchLanguageProps> = ({ color }) => {
    const currentLocale = useLocale();
    const [isPending, startTransition] = useTransition();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Set initial language based on current locale
    const getDisplayLanguage = (locale: string): DisplayLanguage => {
        switch (locale) {
            case "kh":
                return "Khmer(KH)";
            case "ko":
                return "한국어(KR)";
            default:
                return "English(UK)";
        }
    };

    const [language, setLanguage] = useState<DisplayLanguage>(
        getDisplayLanguage(currentLocale)
    );

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: Event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('touchstart', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, []);

    const toggleDropdown = () => {
        if (!isPending) {
            setIsOpen(!isOpen);
        }
    };

    const switchLang = (lang: SupportedLanguage): void => {
        if (lang === currentLocale || isPending) return;

        const newDisplayLanguage = getDisplayLanguage(lang);
        setLanguage(newDisplayLanguage);
        setIsOpen(false); // Close dropdown immediately

        startTransition(() => {
            const expires = new Date();
            expires.setFullYear(expires.getFullYear() + 1);

            document.cookie = `locale=${lang}; path=/; expires=${expires.toUTCString()}; SameSite=Lax`;

            window.location.reload();
        });
    };

    return (
        <div className="relative z-60" ref={dropdownRef}>
            <div className="flex relative w-27 z-50">
                <button
                    type="button"
                    onClick={toggleDropdown}
                    className="cursor-pointer flex w-full justify-between items-center gap-2 p-2 rounded focus:outline-none"
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    disabled={isPending}
                >
                    <p className={`whitespace-nowrap ${color ? color : "text-grey-400"}`}>
                        {language}
                    </p>
                    <ArrowDown2
                        size={21}
                        className={`shrink-0 ${color ? color : "text-grey-400"} ${isPending ? "animate-spin" : isOpen ? "rotate-180" : ""
                            } transition-transform duration-200`}
                    />
                </button>

                {/* Dropdown menu */}
                <div
                    className={`bg-white shadow-2xl rounded overflow-hidden absolute top-full -left-5 md:left-0 flex flex-col w-full min-w-[120px] transition-all duration-300 ${isOpen ? "opacity-100 visible translate-y-1" : "opacity-0 invisible translate-y-0"
                        }`}
                    style={{
                        transform: isOpen ? 'translateY(4px)' : 'translateY(0px)',
                        pointerEvents: isOpen ? 'auto' : 'none'
                    }}
                >
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            switchLang("kh");
                        }}
                        type="button"
                        disabled={isPending || currentLocale === "kh"}
                        className={`flex items-center gap-2 p-3 w-full z-100 text-left hover:bg-gray-200 transition-colors touch-manipulation ${currentLocale === "kh" ? "bg-gray-100 opacity-75" : ""
                            } ${isPending ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                        style={{ minHeight: '44px' }} // Minimum touch target size
                    >
                        <Image
                            src="/flag/khmer.svg"
                            width={18}
                            height={12}
                            alt="Khmer"
                        />
                        <span className="text-gray-700">Khmer</span>
                        {currentLocale === "kh" && (
                            <span className="text-base font-bold text-green">✓</span>
                        )}
                    </button>

                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            switchLang("en");
                        }}
                        type="button"
                        disabled={isPending || currentLocale === "en"}
                        className={`flex items-center gap-2 p-3 w-full text-left hover:bg-gray-200 transition-colors touch-manipulation ${currentLocale === "en" ? "bg-gray-100 opacity-75" : ""
                            } ${isPending ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                        style={{ minHeight: '44px' }}
                    >
                        <Image
                            src="/flag/english.svg"
                            width={18}
                            height={12}
                            alt="English"
                        />
                        <span className="text-gray-700">English</span>
                        {currentLocale === "en" && (
                            <span className="text-base font-bold text-green">✓</span>
                        )}
                    </button>

                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            switchLang("ko");
                        }}
                        type="button"
                        disabled={isPending || currentLocale === "ko"}
                        className={`flex items-center gap-2 p-3 w-full text-left hover:bg-gray-200 transition-colors touch-manipulation ${currentLocale === "ko" ? "bg-gray-100 opacity-75" : ""
                            } ${isPending ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                        style={{ minHeight: '44px' }}
                    >
                        <Image
                            src="/flag/korean.svg"
                            width={18}
                            height={12}
                            alt="Korean"
                        />
                        <span className="text-gray-700">한국어</span>
                        {currentLocale === "ko" && (
                            <span className="text-base font-bold text-green">✓</span>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};