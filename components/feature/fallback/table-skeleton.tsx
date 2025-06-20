export const TableSkeleton: React.FC = ({ column = 5, row = 10 }: { column?: number, row?: number }) => {
    return (
        <div className="w-full h-fit rounded-md border">
            <table className="default w-full divide-y table-fixed animate-pulse">
                <thead>
                    <tr className="">
                        {[...Array(column)].map((_, idx) => (
                            <th key={idx} className="px-1 py-2">
                                <div className="w-full h-7 rounded-md bg-grey-100"></div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y">
                    {[...Array(row)].map((_, index) => (
                        <tr key={index}>
                            {[...Array(column)].map((_, idx) => (
                                <td key={idx} className={`px-1 py-3 ${index % 2 != 0 ? "[&>*]:bg-grey-100/50" : "[&>*]:bg-grey-100"}`}>
                                    <div className="w-full h-5 rounded-md"></div>
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
