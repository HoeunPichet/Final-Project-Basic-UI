import { auth } from "@/auth";

const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`;

interface ApiRequestOptions {
    method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    body?: Record<string, any> | null;
    headers?: Record<string, string>;
    fetchOptions?: RequestInit;
}

type SessionProps = {
    user: {
        payload: {
            token: string;
        };
    };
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
    const session = await auth();
    const sessionData = session as SessionProps | null;
    console.log("Session data server:", sessionData?.user?.payload?.token);

    const defaultHeaders: Record<string, string> = {
        Accept: "*/*",
        "Content-Type": "application/json",
        ...headers,
    };

    // Add authorization header if token exists
    if (sessionData?.user?.payload?.token) {
        defaultHeaders["Authorization"] = `Bearer ${sessionData.user.payload.token}`;
    }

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