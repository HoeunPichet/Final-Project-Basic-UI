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
        <h1 className={`text-2xl sm:text-[1.75rem] font-bold leading-[2.125rem] ${className}`}>
            {first && (
                <>
                    <span className="text-grey-900">{displayTitle}</span>{locale == 'kh' ? '' : ' '}
                    {displayHighlight &&
                        <span className="text-primary-700 underline underline-offset-4">{displayHighlight}</span>
                    }
                </>
            )}
            {!first && (
                <>
                    {displayHighlight &&
                        <>
                            <span className="text-primary-700 underline underline-offset-4">{displayHighlight}</span>{locale == 'kh' ? '' : ' '}
                        </>
                    }
                    <span className="text-grey-900">{displayTitle}</span>
                </>
            )}
        </h1>
    );
};

export default HeadingTitle;
