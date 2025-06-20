export type MonthlyTicketTypeStat = {
    month: string;
    tours: number;
    individuals: number;
    fullMonth: string;
};

export type TicketSalesStatistic = {
    totalSales: {
        value: number | 0;
        percentageChange: number | 0.0;
    };
    totalTicket: {
        value: number;
        percentageChange: number;
    };
};
