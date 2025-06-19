// Format time "Ex: 14:30:00 to 2:30PM"
export const convertTo12Hour = (time24: string): string => {
    if (!time24) return "";

    const [hours, minutes] = time24.split(":").map(Number);
    const period = hours >= 12 ? "PM" : "AM";
    const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
    const minuteString =
        minutes === 0 ? "" : `:${minutes.toString().padStart(2, "0")}`;

    return `${hour12}${minuteString}${period}`;
};

// Format date from api
export const formatDate = (isoDateTime: string | number | Date): string => {
    try {
        const date = new Date(isoDateTime);

        if (isNaN(date.getTime())) {
            return "Invalid date";
        }

        const day = date.getDate().toString().padStart(2, "0");
        const monthNames = [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December",
        ];
        const month = monthNames[date.getMonth()];
        const year = date.getFullYear();

        return `${day} ${month} ${year}`;
    } catch (error) {
        console.error("Error converting date:", error);
        return "Invalid date";
    }
};

// Format money "Ex: 10000 -> 10,000"
export const formatRiel = (value: number): string => {
    const amount: number = isNaN(value) ? 0 : value;
    const formatted: string = new Intl.NumberFormat("en-US").format(amount);
    return formatted;
};

// Format Date Range
export const formatDateRange = (start: string, end: string): string => {
    const startDate = new Date(start);
    const endDate = new Date(end);

    const sameYear = startDate.getFullYear() === endDate.getFullYear();
    const sameMonth = startDate.getMonth() === endDate.getMonth();

    const startFormat = startDate.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        ...(sameYear ? {} : { year: "numeric" }),
    });

    const endFormat = endDate.toLocaleDateString("en-US", {
        ...(sameMonth ? {} : { month: "long" }),
        day: "numeric",
        year: "numeric",
    });

    return `${startFormat} – ${endFormat}`;
};

// Add one day more for selecting datepicker
export const addOneDay = (dateString: string | undefined): Date | "" => {
    if (!dateString) return "";
    const date = new Date(dateString);
    date.setDate(date.getDate() + 1);
    return date;
};

// Phone formatter utility functions
export const formatPhoneNumber = (phone: string): string => {
    // Remove all non-numeric characters
    const cleaned = phone.replace(/\D/g, "");

    // Handle different phone number lengths
    if (cleaned.length === 9) {
        // Format: XXX XXX XXX (9 digits)
        return cleaned.replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3");
    } else if (cleaned.length === 10 || cleaned.length === 11) {
        // Format: XXX XXX XXXX (10 digits or 11 digits)
        return cleaned.replace(/(\d{3})(\d{3})(\d{3,4})/, "$1 $2 $3");
    } else if (cleaned.length === 8) {
        // Format: XXX XXXXX (8 digits)
        return cleaned.replace(/(\d{3})(\d{5})/, "$1 $2");
    } else if (cleaned.length >= 12) {
        // International format: +XX XXX XXX XXX
        return cleaned.replace(/(\d{2})(\d{3})(\d{3})(\d{3})/, "+$1 $2 $3 $4");
    }

    // Return original if doesn't match expected patterns
    return cleaned;
};
