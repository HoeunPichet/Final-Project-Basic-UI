import { Bank } from "iconsax-reactjs";
import { FC } from "react";

// Main skeleton component with grid layout
export const EmptyMuseum: FC = () => (
    <>
        <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-24 h-24 bg-grey-50 rounded-full flex items-center justify-center mb-4">
                <Bank size={40} className="[&>*]:stroke-grey-800" />
            </div>
            <h3 className="text-h6 font-medium text-grey-800 mb-2">No museums found</h3>
            <p className="text-grey-500">Try adjusting your search criteria or filters.</p>
        </div>
    </>
);
