import { ErrorResponse } from "@/types/response";

interface ApiRequestOptions {
    method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    body?: Record<string, any> | null;
    headers?: Record<string, string>;
    fetchOptions?: RequestInit;
}

// Client-side API request function
export const apiRequestClient = async <T>(
    endpoint: string,
    jwtToken?: string,
    {
        method = "GET",
        body = null,
        headers = {},
        fetchOptions = {},
    }: ApiRequestOptions = {}
): Promise<T> => {
    // Get API base URL with fallback
    let API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
    
    if (!API_BASE_URL) {
        console.warn('⚠️ NEXT_PUBLIC_API_URL not set, using default');
        API_BASE_URL = 'http://localhost:8080/api/v1';
    }
    
    // Ensure the URL ends with /api/v1
    if (!API_BASE_URL.endsWith('/api/v1')) {
        if (API_BASE_URL.endsWith('/')) {
            API_BASE_URL = API_BASE_URL.slice(0, -1) + '/api/v1';
        } else {
            API_BASE_URL = API_BASE_URL + '/api/v1';
        }
    }
    
    // Ensure endpoint starts with /
    if (!endpoint.startsWith('/')) {
        endpoint = '/' + endpoint;
    }
    // Remove double slashes (except after http(s):)
    const url = (API_BASE_URL + endpoint).replace(/([^:]\/)\/+/, '$1/');
    
    console.log('🌐 API Request:', url);
    console.log('Method:', method);
    console.log('Options:', fetchOptions);
    
    const defaultHeaders: Record<string, string> = {
        'Accept': '*/*',
        'Content-Type': 'application/json',
        ...headers,
    };
    
    // Add authorization header if token exists
    if (jwtToken) {
        defaultHeaders["Authorization"] = `Bearer ${jwtToken}`;
    }
    
    console.log('Headers:', defaultHeaders);
    
    const options: RequestInit = {
        method,
        headers: defaultHeaders,
        ...fetchOptions,
    };
    
    if (body) {
        options.body = JSON.stringify(body);
    }
    
    try {
        const response = await fetch(url, options);
        
        console.log('Response status:', response.status);
        console.log('Response headers:', Object.fromEntries(response.headers.entries()));
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('❌ API Error:', response.status, errorText);
            throw new Error(`API request failed: ${response.status} ${errorText}`);
        }
        
        const data: T = await response.json();
        console.log('Response data:', data);
        return data;
    } catch (err) {
        if (err instanceof TypeError && err.message === 'Failed to fetch') {
            console.error('❌ Network error or CORS issue. Check if backend is running and CORS is configured.');
        }
        console.error('API request failed:', err);
        // Handle errors consistently
        const errorMessage =
            err instanceof Error ? err.message : "An unexpected error occurred";

        // Return a typed error response
        const errorResponse: ErrorResponse = {
            status: 500,
            message: errorMessage,
        };
        return errorResponse as unknown as T; // Cast to satisfy return type
    }
}; 