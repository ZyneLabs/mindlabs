import { API_CONFIG } from '@/core/config';
import type { ContactFormData, ContactSubmissionResponse } from '@/core/types';

/**
 * Submits contact form data to the MindLabs submission service.
 * First routes through the internal API endpoint (/api/contact) to ensure
 * reliable server-to-server forwarding without CORS restrictions.
 * Falls back to direct POST if local route is unreachable.
 */
export async function submitContactForm(
  data: ContactFormData
): Promise<ContactSubmissionResponse> {
  const payload: ContactFormData = {
    ...data,
    submittedAt: data.submittedAt || new Date().toISOString(),
  };

  // 1. Try local API route (server-side proxy)
  try {
    const res = await fetch(API_CONFIG.LOCAL_CONTACT_ROUTE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      const result = await res.json().catch(() => ({ success: true }));
      return {
        success: true,
        message:
          result.message ||
          'Thank you! Your message has been sent successfully.',
        data: result,
      };
    } else {
      const errorResult = await res.json().catch(() => null);
      return {
        success: false,
        error:
          errorResult?.error ||
          `Submission failed (${res.status}). Please try again.`,
      };
    }
  } catch (localError) {
    console.warn(
      'Local contact API call failed, attempting direct submission:',
      localError
    );
  }


  // 2. Direct submission fallback
  try {
    const directRes = await fetch(API_CONFIG.SUBMIT_FORM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (directRes.ok) {
      return {
        success: true,
        message: 'Thank you! Your message has been sent successfully.',
      };
    }

    const errText = await directRes.text().catch(() => 'Unknown error');
    return {
      success: false,
      error: `Submission failed (${directRes.status}): ${errText}`,
    };
  } catch (error) {
    console.error('Contact form direct submission error:', error);
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'Unable to send message at this time. Please try again.',
    };
  }
}
