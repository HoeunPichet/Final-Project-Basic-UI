import React from 'react';

// Translation hook (you'll need to implement this based on your i18n setup)
// This is a placeholder - replace with your actual translation hook
const useTranslation = () => {
    // This should return your translation function
    // For example, if using react-i18next: const { t } = useTranslation();
    const t = (key: string) => {
        // Placeholder implementation - replace with your actual translation logic
        const translations: { [key: string]: string } = {
            // Add your translation keys here
        };
        return translations[key] || key;
    };
    
    return { t };
};

type HeadingTitleProps = {
    title?: string;
    titleKey?: string; // Translation key for title
    highlight?: string | null;
    highlightKey?: string; // Translation key for highlight
    className?: string;
    first?: boolean;
}

const HeadingTitle: React.FC<HeadingTitleProps> = ({
    title,
    titleKey,
    highlight,
    highlightKey,
    className = "",
    first = true,
}) => {
    const { t } = useTranslation();
    
    // Use translation key if provided, otherwise use the direct text
    const displayTitle = titleKey ? t(titleKey) : title;
    const displayHighlight = highlightKey ? t(highlightKey) : highlight;

    return (
        <h1 className={`text-h4 ${className}`}>
            {first && (
                <>
                    <span className="text-grey-900">{displayTitle} </span>{' '}
                    {displayHighlight &&
                        <span className="text-primary-700 underline underline-offset-4">{displayHighlight}</span>
                    }
                </>
            )}
            {!first && (
                <>
                    {displayHighlight &&
                        <>
                            <span className="text-primary-700 underline underline-offset-4">{displayHighlight}</span>{' '}
                        </>
                    }
                    <span className="text-grey-900">{displayTitle}</span>
                </>
            )}
        </h1>
    );
};

export default HeadingTitle;