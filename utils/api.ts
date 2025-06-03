import { auth } from "@/auth";


// import { auth } from "@/auth";
const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`;
interface ApiRequestOptions {
    method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    body?: Record<string, any> | null;
    headers?: Record<string, string>;
    fetchOptions?: RequestInit;
}

export async function apiRequest<T>(
    endpoint: string,
    {
        method = "GET",
        body = null,
        headers = {},
        fetchOptions = {},
    }: ApiRequestOptions = {}
): Promise<T> {
    const defaultHeaders = {
        Accept: "*/*",
        "Content-Type": "application/json",
        ...headers,
    };
    const session = await auth();
    console.log("session" , session)
    const options: RequestInit = {
        method,
        headers: defaultHeaders,
        ...fetchOptions,
    };
  
    if (body) {
        options.body = JSON.stringify(body);
    }
    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    const data: T = await response.json();
    return data;
}
