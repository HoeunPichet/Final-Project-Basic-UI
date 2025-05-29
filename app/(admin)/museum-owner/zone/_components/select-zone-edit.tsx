import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";



export default function SelectZoneEdit() {
    return (
        <>
            <Select name="category">
                <SelectTrigger className="w-full">
                    <SelectValue placeholder="Historical" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="2">Historical</SelectItem>
                    <SelectItem value="3">History</SelectItem>
                </SelectContent>
            </Select>
        </> 
    )
}