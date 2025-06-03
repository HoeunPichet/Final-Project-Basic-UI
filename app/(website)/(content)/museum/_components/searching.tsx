import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { SearchNormal } from "iconsax-reactjs";
import { FC } from "react";

export const Searching: FC = () => {
    return (
        <>
            <Label htmlFor="title">
                Search for
            </Label>
            <div className="bg-grey-50 w-full relative rounded-sm h-12 flex items-center px-1">
                <input
                    type="text"
                    name="search"
                    className="outline-none px-3 w-full placeholder:text-grey-400"
                    placeholder="Search by title..."
                />
                <Button size={"icon"}>
                    <SearchNormal size={18} />
                </Button>
            </div>
        </>
    );
}
