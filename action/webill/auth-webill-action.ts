/* eslint-disable @typescript-eslint/no-unused-vars */
"use server";
import { ApiResponseWebill } from "@/types/response";
import { apiRequestWebill } from "@/utils/api-webill";
import { toast } from "sonner";

// Define the type for the login parameters
interface webillParams {
  client_id?: string;
  client_secret?: string;
}

type authTokenProps = {
      access_token? : string,
      token_type?:string,
      expires_in?:number; 
}

export const authWebillAction = async ({ client_id, client_secret }: webillParams) => {
  
  try {
    if (!client_id || !client_secret) {
      toast.error("client_id and client_secret are required");
      return; // Add return statement to exit early
    }

    const response = await apiRequestWebill<ApiResponseWebill<authTokenProps>>(
      `/auth/token`,
      {
        method: "POST",
        body: {
          client_id: client_id,
          client_secret: client_secret // Fixed: was using client_id instead of client_secret
        }
      }
    );
    
    return response;
  } catch (error) {
  }
};