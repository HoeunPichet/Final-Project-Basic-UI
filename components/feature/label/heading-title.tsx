import React from 'react';

type HeadingTitleProps = {
    title?: string;
    highlight?: string | null;
    className?: string;
}

const HeadingTitle: React.FC<HeadingTitleProps> = ({
    title,
    highlight,
    className = "",
}) => {

    return (
        <h1 className={`text-h4 ${className}`}>
            <span className="text-grey-900">{title}</span>{' '}
            {highlight &&
                <span className="text-primary-700 underline underline-offset-4">{highlight}</span>
            }
        </h1>
    );
};

export default HeadingTitle;
