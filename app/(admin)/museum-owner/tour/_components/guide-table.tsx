import { EmptyTable } from "@/components/feature/fallback/empty-table";
import { TourProps } from "@/types/tour";
import { formatPhoneNumber } from "@/utils/format";
import { User } from "iconsax-reactjs";

export const GuideTable: React.FC<{ tour: TourProps | null }> = ({ tour }) => {
    const guides = tour?.guides || [];

    return (
        <div className="grid gap-5 w-full">
            <div className="flex gap-2 items-center">
                <User size={24} className="[&>*]:stroke-primary-700" />
                <h4 className="text-s1 text-grey-900">Guides</h4>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>NO</th>
                        <th className="text-left">NAME</th>
                        <th>CONTACT NUMBER</th>
                    </tr>
                </thead>
                <tbody>
                    {guides && guides.length > 0 && guides.map((item, idx) => (
                        <tr key={idx}>
                            <td className="text-center">{idx + 1}</td>
                            <td>{item?.guide?.guideName || "N/A"}</td>
                            <td className="text-center">{formatPhoneNumber(item?.guide?.contactNumber || "") || "N/A"}</td>
                        </tr>
                    ))}
                    {(!guides || guides.length == 0) && <EmptyTable colspan={3} />}
                </tbody>
            </table>
        </div>
    );
}
