import { NextRequest, NextResponse } from 'next/server';

export async function PATCH(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';
        const body = await request.json();
        
        const response = await fetch(`${backendUrl}/notification/${params.id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                // Forward the Authorization header if present
                ...(request.headers.get('authorization') && {
                    'Authorization': request.headers.get('authorization')!
                })
            },
            body: JSON.stringify(body),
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
            { error: 'Failed to update notification' },
            { status: 500 }
        );
    }
} 