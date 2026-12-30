import type { HealthResponse } from '@cloudops/shared';
export const endpoint = '/api/v1/health';

export async function getHealth(signal: AbortSignal) {
  const start = performance.now();
  const response = await fetch(endpoint, { signal, cache: 'no-store' });
  if (!response.ok) throw new Error('Health check failed');
  const data: Partial<HealthResponse> = await response.json();
  if (
    data?.status !== 'UP' ||
    data.service !== 'cloudops-platform' ||
    typeof data.version !== 'string' ||
    !data.version
  )
    throw new Error('Invalid health response');
  return {
    data: { status: data.status, service: data.service, version: data.version },
    ms: Math.round(performance.now() - start),
    code: response.status,
  };
}
