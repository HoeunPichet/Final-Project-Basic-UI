/* eslint-disable @typescript-eslint/no-unused-vars */
import { toast } from "sonner";

type MoneyProps = {
    money: number;
}

export default function FormatMoney({ money }: MoneyProps) {
    const formatCurrency = (amount: number): string => {
        try {
            return new Intl.NumberFormat('km-KH', {
                style: 'currency',
                currency: 'KHR',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0
            }).format(amount);
        } catch (error) {
            return `${amount.toLocaleString()} ៛`;
        }
    };
    
    return (
        <span className="font-medium">
            {formatCurrency(money)}
        </span>
    );
}