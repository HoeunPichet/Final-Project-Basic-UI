import { FC, PropsWithChildren } from "react";

const Innercard: FC<PropsWithChildren> = ({ children }) => {
    return (
        <div className="grid w-full p-5 bg-white shadow-600 rounded-md">
            {children}
        </div>
    );
};

export default Innercard;
