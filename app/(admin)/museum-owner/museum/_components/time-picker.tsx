import { useForm, Controller } from "react-hook-form";
import { useState } from "react";
import { useId } from "react";
import { SchedulesProps } from "@/types/schedules";
import { toast } from "sonner";
import { editScheduleAction } from "@/action/schedule/schedule-action";

const ToggleCheckbox: React.FC<{
    checked?: boolean;
    onChange?: (checked: boolean) => void;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any
}> = ({ checked = false, onChange, ...props }) => {
    const uniqueId = useId();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange?.(e.target.checked);
    };

    return (
        <label htmlFor={uniqueId} className="cursor-pointer relative flex items-center rounded-full w-12 h-6 p-0.5 group/checkout">
            <input
                type="checkbox"
                id={uniqueId}
                checked={checked}
                onChange={handleChange}
                {...props}
                className="sr-only peer"
            />
            <div className="absolute top-0 left-0 w-full h-full transition-colors bg-grey-50 peer-checked:bg-primary-700 rounded-full group-focus-within/checkout:ring-1 ring-primary-50"></div>
            <div className="w-5 h-5 rounded-full bg-white shadow-xs transition-all translate-0 peer-checked:translate-x-[1.45rem]"></div>
        </label>
    );
}

interface ScheduleFormData {
    schedules: {
        scheduleId: string;
        dayOfWeek: string;
        openingTime: string;
        closingTime: string;
        dayOff: boolean;
    }[];
}

interface TimePickerProps {
    schedules: SchedulesProps[];
    onSubmit?: (data: ScheduleFormData) => void;
    onCancel?: () => void;
}

export function TimePicker({ schedules, onSubmit, onCancel }: TimePickerProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Function to format time from backend for display (handles HH:mm:ss to HH:mm)
    const formatTimeForDisplay = (timeString: string | null) => {
        if (!timeString) return '';
        // If it's "HH:mm:ss", take the first 5 characters
        if (timeString.length === 8 && timeString[2] === ':' && timeString[5] === ':') {
            return timeString.substring(0, 5);
        }
        // If it's already HH:mm format
        if (timeString.length === 5 && timeString[2] === ':') {
            return timeString;
        }
        // Otherwise, assume it's already in correct format
        return timeString;
    };

    // Function to format time for backend (ensures HH:mm format)
    const formatTimeForBackend = (timeString: string) => {
        if (!timeString || timeString.trim() === '') {
            return null; // Return null for empty times
        }

        // Ensure the time is in HH:mm format
        if (/^\d{1,2}:\d{2}$/.test(timeString)) {
            const [hours, minutes] = timeString.split(':');
            return `${hours.padStart(2, '0')}:${minutes}`;
        }

        return timeString;
    };

    // Initialize form with existing schedule data
    const { control, handleSubmit, watch, formState: { errors } } = useForm<ScheduleFormData>({
        defaultValues: {
            schedules: schedules.map(schedule => ({
                scheduleId: schedule.scheduleId,
                dayOfWeek: schedule.dayOfWeek,
                openingTime: formatTimeForDisplay(schedule.openingTime) || "",
                closingTime: formatTimeForDisplay(schedule.closingTime) || "",
                dayOff: schedule.dayOff
            }))
        }
    });

    // Watch all schedule values to get real-time updates
    const watchedSchedules = watch('schedules');

    const onFormSubmit = async (data: ScheduleFormData) => {
        setIsSubmitting(true);
        try {
            // Transform data to match server action expectations
            const scheduleData = data.schedules.map(schedule => {
                // For days that are off, send null for times, otherwise format properly
                const formattedData = {
                    scheduleId: schedule.scheduleId,
                    dayOfWeek: schedule.dayOfWeek,
                    dayOff: schedule.dayOff
                };

                if (schedule.dayOff) {
                    // When day is off, don't send time fields at all or send null
                    return {
                        ...formattedData,
                        openingTime: null,
                        closingTime: null
                    };
                } else {
                    // When day is working, ensure times are properly formatted
                    return {
                        ...formattedData,
                        openingTime: formatTimeForBackend(schedule.openingTime),
                        closingTime: formatTimeForBackend(schedule.closingTime)
                    };
                }
            });

            const response = await editScheduleAction(scheduleData);
            if (response?.status === "CREATED") {
                toast.success(response?.message)
            }
            // Call optional onSubmit callback
            onSubmit?.(data);
        } catch (error) {
            toast.error("Failed to update schedule");
            console.error("Schedule update error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
            {schedules.map((schedule, index) => {
                const currentSchedule = watchedSchedules[index];
                const isDayOff = currentSchedule?.dayOff ?? schedule.dayOff;
                const isWorking = !isDayOff;

                return (
                    <div key={schedule.scheduleId} className="border border-grey-400 rounded-md px-5 py-3 space-y-3">
                        <div className="flex gap-3 items-center justify-between">
                            <h6 className="text-p1 text-grey-900">{schedule.dayOfWeek}</h6>
                            <Controller
                                name={`schedules.${index}.dayOff`}
                                control={control}
                                render={({ field }) => (
                                    <ToggleCheckbox
                                        checked={isWorking}
                                        onChange={(checked) => {
                                            field.onChange(!checked);
                                        }}
                                    />
                                )}
                            />
                        </div>

                        <div className={`bg-slate-light rounded-md w-full grid p-3 gap-3 transition-opacity ${isWorking ? 'opacity-100' : 'opacity-50'}`}>
                            <dl className="flex w-full gap-2 justify-between items-center">
                                <dt className="text-p1 text-grey-900">Opening Hour</dt>
                                <dd className="bg-white rounded-md p-1">
                                    <Controller
                                        name={`schedules.${index}.openingTime`}
                                        control={control}
                                        rules={{
                                            required: isWorking ? "Opening time is required when day is working" : false
                                        }}
                                        render={({ field }) => (
                                            <input
                                                {...field}
                                                type="time"
                                                className="outline-0"
                                                disabled={isDayOff}
                                            />
                                        )}
                                    />
                                </dd>
                            </dl>

                            <dl className="flex w-full gap-2 justify-between items-center">
                                <dt className="text-p1 text-grey-900">Closing Hour</dt>
                                <dd className="bg-white rounded-md p-1">
                                    <Controller
                                        name={`schedules.${index}.closingTime`}
                                        control={control}
                                        rules={{
                                            required: isWorking ? "Closing time is required when day is working" : false,
                                            validate: (value) => {
                                                if (isWorking && currentSchedule?.openingTime && value) {
                                                    return value > currentSchedule.openingTime || "Closing time must be after opening time";
                                                }
                                                return true;
                                            }
                                        }}
                                        render={({ field }) => (
                                            <input
                                                {...field}
                                                type="time"
                                                className="outline-0"
                                                disabled={isDayOff}
                                            />
                                        )}
                                    />
                                </dd>
                            </dl>

                            {/* Display validation errors */}
                            {errors.schedules?.[index]?.openingTime && (
                                <p className="text-red-500 text-sm">{errors.schedules[index]?.openingTime?.message}</p>
                            )}
                            {errors.schedules?.[index]?.closingTime && (
                                <p className="text-red-500 text-sm">{errors.schedules[index]?.closingTime?.message}</p>
                            )}
                        </div>
                    </div>
                );
            })}

            <div className="flex justify-end gap-3 pt-4">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 text-grey-700 bg-grey-100 rounded-md hover:bg-grey-200 transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-2 bg-primary-700 text-white rounded-md hover:bg-primary-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    {isSubmitting ? "Updating..." : "Update Schedule"}
                </button>
            </div>
        </form>
    );
}