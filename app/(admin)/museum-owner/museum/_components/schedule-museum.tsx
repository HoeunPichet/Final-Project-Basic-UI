import { SchedulesProps } from "@/types/schedules";
import { convertTo12Hour } from "@/utils/format";

// Define the component props type
interface ScheduleMuseumProps {
    items: SchedulesProps[];
}

export default function ScheduleMuseum({ items }: ScheduleMuseumProps) {
    console.log("ScheduleMuseumProps" , items)

    interface FormatDayName {
        (dayString: string): string;
    }

    const formatDayName: FormatDayName = (dayString) => {
        if (!dayString) return '';
        
        // Handle ranges like "THURSDAY - SUNDAY"
        if (dayString.includes(' - ')) {
            return dayString.split(' - ')
                .map(day => day.charAt(0) + day.slice(1).toLowerCase())
                .join(' - ');
        }
        
        // Handle single days
        return dayString.charAt(0) + dayString.slice(1).toLowerCase();
    };

    // Process schedule data
    const processSchedule = () => {
        if (!items || !Array.isArray(items)) return [];
        
        return items.map(item => ({
            days: formatDayName(item.dayOfWeek),
            openingTime: item.openingTime,
            closingTime: item.closingTime,
            dayOff: item.dayOff
        }));
    };
    const displaySchedule = processSchedule();
    return (
            <div className="px-5 py-4 rounded-lg border">
                {displaySchedule.length > 0 ? (
                    <div className="space-y-3">
                        {displaySchedule.map((item, index) => (
                            <div key={index} className="flex w-full items-center justify-between py-1">
                                <p className="text-p1 text-gray-700 min-w-0 pr-4">
                                    {item.days}
                                </p>
                                {item.dayOff ? (
                                    <p className="text-sm font-semibold text-red-600">Closed</p>
                                ) : item.openingTime && item.closingTime ? (
                                    <p className="text-sm text-gray-700 whitespace-nowrap">

                                        <span className="text-md ml-0.5 mr-1">
                                            {convertTo12Hour(item.openingTime)}
                                        </span>
                                        <span className="mx-1">-</span>
                                        <span className="text-md ml-0.5">
                                            {convertTo12Hour(item.closingTime)}
                                        </span>
                                    </p>
                                ) : (
                                    null
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex w-full items-center justify-center py-8">
                        <p className="text-sm text-gray-500">No schedule available</p>
                    </div>
                )}
        </div>
    );
}