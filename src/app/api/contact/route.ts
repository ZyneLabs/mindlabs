import { NextResponse } from 'next/server';
import { API_CONFIG } from '@/core/config';

export async function POST(request: Request) {
  try {
    let payload: Record<string, unknown> = {};

    const contentType = request.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      payload = await request.json();
    } else if (
      contentType.includes('multipart/form-data') ||
      contentType.includes('application/x-www-form-urlencoded')
    ) {
      const formData = await request.formData();
      payload = Object.fromEntries(formData.entries());
    } else {
      // Fallback: try parsing JSON first, else text
      try {
        payload = await request.json();
      } catch {
        payload = { raw: await request.text() };
      }
    }

    // Attach timestamp if not provided
    if (!payload.submittedAt) {
      payload.submittedAt = new Date().toISOString();
    }

    // Forward to remote Mindlabs submit endpoint
    const response = await fetch(API_CONFIG.SUBMIT_FORM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => 'Unknown error');
      console.error(
        `Remote submission endpoint failed with status ${response.status}:`,
        errorText
      );
      return NextResponse.json(
        {
          success: false,
          error: `Remote submission failed: ${errorText}`,
        },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your message has been sent successfully.',
    });
  } catch (error) {
    console.error('Contact API route error:', error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : 'Internal server error',
      },
      { status: 500 }
    );
  }
}
