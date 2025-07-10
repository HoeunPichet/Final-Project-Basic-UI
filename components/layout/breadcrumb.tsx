import { ArrowRight2 } from "iconsax-reactjs";

type BreadcrumbProps = {
    main: string;
    items: string[]
};

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ main, items }) => {
    return (
        <>
            <div className="py-2 sm:py-3 border-t border-gray-100 px-4 sm:px-7 flex flex-col sm:flex-row gap-2 sm:gap-3.5 items-start sm:items-center shadow-sm">
                <h6 className="text-sm sm:text-s1 font-medium">{main}</h6>
                <span className="hidden sm:inline text-grey-100 text-xl">|</span>
                <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                    {items && items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-1 sm:gap-2">
                            <h6 className={`text-xs sm:text-s2 ${idx == items.length - 1 ? "text-grey-400" : ""} break-words`}>{item}</h6 >
                            {idx != items.length - 1 &&
                                <ArrowRight2 color="var(--color-grey-400)" variant="Outline" size={14} className="sm:w-4 sm:h-4 shrink-0" />
                            }
                        </div>
                    ))}
                </div>
            </div >
        </>
    );
}
