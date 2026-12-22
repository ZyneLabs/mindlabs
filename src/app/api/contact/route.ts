import { NextResponse } from 'next/server';
import { API_CONFIG } from '@/core/config';
import type { TurnstileVerifyResponse } from '@/core/types';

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

    // 1. Verify Cloudflare Turnstile token
    const token = (payload.turnstileToken || payload['cf-turnstile-response']) as string | undefined;
    const secretKey = process.env.TURNSTILE_SECRET_KEY;

    if (!secretKey) {
      console.error('TURNSTILE_SECRET_KEY is not defined in environment variables.');
      return NextResponse.json(
        {
          success: false,
          error:
            process.env.NODE_ENV !== 'production'
              ? 'TURNSTILE_SECRET_KEY is missing in .env.local.'
              : 'Server security configuration error. Please contact site administrator.',
        },
        { status: 500 }
      );
    }

    if (!token || typeof token !== 'string' || token.trim() === '') {
      return NextResponse.json(
        {
          success: false,
          error: 'Please complete the security verification challenge.',
        },
        { status: 400 }
      );
    }

    // Validate with Cloudflare siteverify endpoint
    const verifyBody = new URLSearchParams();
    verifyBody.append('secret', secretKey);
    verifyBody.append('response', token);

    const clientIp =
      request.headers.get('cf-connecting-ip') ||
      request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      request.headers.get('x-real-ip');

    if (clientIp) {
      verifyBody.append('remoteip', clientIp);
    }

    const verifyRes = await fetch(API_CONFIG.TURNSTILE_VERIFY_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: verifyBody.toString(),
    });

    if (!verifyRes.ok) {
      console.error(`Turnstile siteverify HTTP error: ${verifyRes.status}`);
      return NextResponse.json(
        {
          success: false,
          error: 'Unable to verify security challenge. Please try again.',
        },
        { status: 400 }
      );
    }

    const verifyData = (await verifyRes.json()) as TurnstileVerifyResponse;

    if (!verifyData.success) {
      console.warn('Turnstile verification rejected:', verifyData['error-codes']);
      return NextResponse.json(
        {
          success: false,
          error: 'Security verification failed. Please refresh and try again.',
        },
        { status: 400 }
      );
    }

    // 2. Attach timestamp if not provided
    if (!payload.submittedAt) {
      payload.submittedAt = new Date().toISOString();
    }

    // Strip internal Turnstile fields before forwarding to external service
    const cleanPayload = { ...payload };
    delete cleanPayload.turnstileToken;
    delete cleanPayload['cf-turnstile-response'];


    // 3. Forward to remote Mindlabs submit endpoint
    const response = await fetch(API_CONFIG.SUBMIT_FORM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cleanPayload),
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
