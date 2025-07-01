"use client"

import React from 'react';
import { useLocale, useTranslations } from "next-intl";

type HeadingTitleProps = {
    title?: string;
    highlight?: string | null;
    className?: string;
    first?: boolean;
    // New props for translation support
    titleKey?: string;
    highlightKey?: string;
    namespace?: string; // e.g., 'navigation', 'explore', etc.
}

const HeadingTitle: React.FC<HeadingTitleProps> = ({
    title,
    highlight,
    className = "",
    first = true,
    titleKey,
    highlightKey,
    namespace = "explore" // default namespace
}) => {
    const t = useTranslations(namespace);
    // Use translated text if keys are provided, otherwise use the direct props
    const displayTitle = titleKey ? t(titleKey) : title;
    const displayHighlight = highlightKey ? t(highlightKey) : highlight;

    const locale = useLocale();

    return (
        <h1 className={`
            text-lg 
            sm:text-xl 
            md:text-2xl 
            lg:text-h1 
            font-bold 
            leading-tight 
            sm:leading-snug 
            md:leading-normal 
            lg:leading-[2.125rem]
            tracking-tight
            sm:tracking-normal
            lg:tracking-normal
            px-2 
            sm:px-0
            lg:px-0
            ${className}
        `}>
            {first && (
                <>
                    <span className="text-grey-900 break-words lg:break-normal">{displayTitle}</span>
                    {locale !== 'kh' && ' '}
                    {displayHighlight && (
                        <span className="text-primary-700 underline underline-offset-2 sm:underline-offset-4 lg:underline-offset-4 break-words lg:break-normal">
                            {displayHighlight}
                        </span>
                    )}
                </>
            )}
            {!first && (
                <>
                    {displayHighlight && (
                        <>
                            <span className="text-primary-700 underline underline-offset-2 sm:underline-offset-4 lg:underline-offset-4 break-words lg:break-normal">
                                {displayHighlight}
                            </span>
                            {locale !== 'kh' && ' '}
                        </>
                    )}
                    <span className="text-grey-900 break-words lg:break-normal">{displayTitle}</span>
                </>
            )}
        </h1>
    );
};

export default HeadingTitle;
