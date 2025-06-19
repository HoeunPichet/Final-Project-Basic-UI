export const EmptyTable: React.FC<{ colspan?: number }> = ({ colspan = 5 }) => (
    <>
        <tr>
            <td colSpan={colspan} className="text-center text-grey-900">No Data</td>
        </tr>
    </>
);
