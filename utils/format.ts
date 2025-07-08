import dayjs from "dayjs";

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
            return "";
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
        return "";
    }
};

// Format money "Ex: 10000 -> 10,000"
export const formatRiel = (value: number): string => {
    const amount: number = isNaN(value) ? 0 : value;
    const formatted: string = new Intl.NumberFormat("en-US").format(amount);
    return formatted;
};

// Format money "Ex: 10000 -> 10,000.00"
export const formatDollar = (value: string | number): string => {
    if (!String(value) || String(value).trim() === "") {
        return "0.00";
    }

    const numValue = parseFloat(String(value));

    if (isNaN(numValue)) {
        return "0.00";
    }

    const formatter = new Intl.NumberFormat("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    return formatter.format(numValue);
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

// Main utility function to convert "03 June 2025" to "yyyy-MM-dd"
export const convertToLocalDate = (dateString: string): string => {
    try {
        // Clean the input
        const cleanedDate = dateString.trim();

        // Parse the date - works with various formats
        const parsedDate = new Date(cleanedDate);

        // Check if the date is valid
        if (isNaN(parsedDate.getTime())) {
            throw new Error("Invalid date format");
        }

        // Get year, month, day
        const year = parsedDate.getFullYear();
        const month = String(parsedDate.getMonth() + 1).padStart(2, "0"); // getMonth() returns 0-11
        const day = String(parsedDate.getDate()).padStart(2, "0");

        // Return in yyyy-MM-dd format
        return `${year}-${month}-${day}`;
    } catch (error) {
        console.error("Date conversion error:", error);
        throw new Error(`Failed to convert date: ${dateString}`);
    }
};

// Enhanced time formatting function
export const formatNotificationTime = (
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        createdAt: string | number | Date | any[] | null | undefined
    ): string => {
        if (!createdAt) return "Just now";

        let dateStr = "";

        if (typeof createdAt === "string") {
            // Truncate microseconds beyond milliseconds
            dateStr = createdAt.replace(/(\.\d{3})\d*/, "$1");
        } else if (Array.isArray(createdAt)) {
            // Handle array format: [year, month, day, hour, minute, second, ms]
            const [
                year,
                month,
                day,
                hour = 0,
                minute = 0,
                second = 0,
                millisecond = 0,
            ] = createdAt;
            const date = new Date(
                Date.UTC(
                    year,
                    month - 1,
                    day,
                    hour,
                    minute,
                    second,
                    millisecond
                )
            );
            dateStr = date.toISOString();
        } else if (createdAt instanceof Date) {
            dateStr = createdAt.toISOString();
        } else if (typeof createdAt === "number") {
            dateStr = new Date(createdAt).toISOString();
        } else {
            return "Just now";
        }

        const parsedDate = dayjs(dateStr);
        return parsedDate.isValid() ? parsedDate.fromNow() : "Just now";
    };
