export type OverviewProps = {
    totalFollowers: {
        value : number | 0;
        percentageChange : number | 0 ;
    },
    newFollowers:{
        value : number | 0;
        percentageChange : number | 0  ;
    },
    newBooking:{
        value : number | 0;
        percentageChange : number | 0 ;
    }
};

export type OverviewAdminProps = {
    newVisitors: {
        value: number | 0;
        percentageChange: number | 0;
    };
    totalVisitors: {
        value: number | 0;
        percentageChange: number | 0;
    };
    newBooking: {
        value: number | 0;
        percentageChange: number | 0;
    };
};

export type OverviewAdminMuseum = {
    totalMuseum: {
        value: number | 0;
        percentageChange: number | 0;
    };
    newMuseum: {
        value: number | 0;
        percentageChange: number | 0;
    };
};