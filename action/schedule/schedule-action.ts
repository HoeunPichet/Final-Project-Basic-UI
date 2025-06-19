"use server";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { revalidatePath } from "next/cache";
import { toast } from "sonner";

// Define the type for a single schedule item
interface ScheduleItem {
  dayOfWeek: string;
  openingTime: string | null;
  closingTime: string | null;
  dayOff: boolean;
}

// Define the type for the schedule parameters (array of schedule items)
type ScheduleParams = ScheduleItem[];

export const editScheduleAction = async (scheduleData: ScheduleParams) => {
  try {
    const response = await apiRequest<ApiResponse<null>>(
      `/museum/schedule`,
      {
        method: "PUT",
        body: scheduleData,
      }
    );
    
    revalidatePath("/museum-owner/museum");
    return response;
  } catch (error) {
    toast.error(error instanceof Error ? error.message : "Schedule update failed");
    throw error; // Re-throw to allow caller to handle if needed
  }
};