import { Button } from "@/components/ui/button";
import { SearchNormal } from "iconsax-reactjs";
import { getTranslations } from "next-intl/server";
import React, { FC } from "react";
// import { useTranslations } from "use-intl";
export const SearchInput: FC = async () => {
    const t = await getTranslations("explore");
    // const t = useTranslations("explore");
    return (
        <form>
            <div className="bg-grey-50 relative rounded-sm h-12 hidden sm:flex items-center px-1">
                <input
                    type="text"
                    className="outline-none px-3 w-56 placeholder:text-grey-400"
                    placeholder={t("searching")}
                />
                <Button size={"icon"}>
                  <SearchNormal size={18} />
                </Button>
            </div>
        </form>
    );
};
