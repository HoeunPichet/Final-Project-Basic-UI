import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    try {
        const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';
        const response = await fetch(`${backendUrl}/notification/realtime/recent`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                // Forward the Authorization header if present
                ...(request.headers.get('authorization') && {
                    'Authorization': request.headers.get('authorization')!
                })
            },
        });

        const data = await response.json();
        
        return NextResponse.json(data, {
            status: response.status,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    } catch (error) {
        console.error('Proxy error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch recent notifications' },
            { status: 500 }
        );
    }
} 