export const TableSkeleton: React.FC<{ column?: number, row?: number }> = ({ column = 5, row = 10 }) => {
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
                                <td key={idx} className={`px-1 py-4 ${index % 2 != 0 ? "[&>*]:bg-grey-100/50" : "[&>*]:bg-grey-100"}`}>
                                    <div className={`h-4 rounded-md ${index % 2 != 0 ? "w-full" : "w-4/5"}`}></div>
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
