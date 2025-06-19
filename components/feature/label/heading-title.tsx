"use client";

import React from "react";
import { useTranslations } from "next-intl";

type HeadingTitleProps = {
    title?: string;
    titleKey?: string; // Translation key for title
    highlight?: string | null;
    highlightKey?: string; // Translation key for highlight
    className?: string;
    first?: boolean;
    // New props for translation support
    titleKey?: string;
    highlightKey?: string;
    namespace?: string; // e.g., 'navigation', 'explore', etc.
};

const HeadingTitle: React.FC<HeadingTitleProps> = ({
    title,
    titleKey,
    highlight,
    highlightKey,
    className = "",
    first = true,
    titleKey,
    highlightKey,
    namespace = "explore", // default namespace
}) => {
    const t = useTranslations(namespace);
    // Use translated text if keys are provided, otherwise use the direct props
    const displayTitle = titleKey ? t(titleKey) : title;
    const displayHighlight = highlightKey ? t(highlightKey) : highlight;

    return (
        <h1 className={`text-h4 ${className}`}>
            {first && (
                <>
                    <span className="text-grey-900">{displayTitle} </span>{" "}
                    {displayHighlight && (
                        <span className="text-primary-700 underline underline-offset-4">
                            {displayHighlight}
                        </span>
                    )}
                </>
            )}
            {!first && (
                <>
                    {displayHighlight && (
                        <>
                            <span className="text-primary-700 underline underline-offset-4">
                                {displayHighlight}
                            </span>{" "}
                        </>
                    )}
                    <span className="text-grey-900">{displayTitle}</span>
                </>
            )}
        </h1>
    );
};

export default HeadingTitle;
