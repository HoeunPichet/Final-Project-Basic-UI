import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ZoneCategoryProps } from "@/types/zone";

export const SelectCategoryZone: React.FC<{
    defaultValue?: string | undefined,
    items: ZoneCategoryProps[],
    name?: string,
    value?: string,
    onValueChange?: (value: string) => void
}> = ({ defaultValue = "", items, name = "category", value, onValueChange }) => {

    return (
        <Select name={name} defaultValue={defaultValue} value={value} onValueChange={onValueChange}>
            <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Category" />
            </SelectTrigger>
            <SelectContent>
                {items && items.map(item => (
                    <SelectItem key={item.zoneCategoryId} value={item.zoneCategoryId}>
                        {item.name}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}
