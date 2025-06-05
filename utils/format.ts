export const convertTo12Hour = (time24: string): string => {
    if (!time24) return "";

    const [hours, minutes] = time24.split(":").map(Number);
    const period = hours >= 12 ? "PM" : "AM";
    const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
    const minuteString =
        minutes === 0 ? "" : `:${minutes.toString().padStart(2, "0")}`;

    return `${hour12}${minuteString}${period}`;
};

export const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Invalid date";
    return date.toLocaleDateString('en-US', {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
};
