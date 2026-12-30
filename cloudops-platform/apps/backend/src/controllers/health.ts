import type { RequestHandler } from 'express';
import type { HealthResponse } from '@cloudops/shared';

export const getHealth: RequestHandler<object, HealthResponse> = (
  _request,
  response,
) => {
  response
    .set('Cache-Control', 'no-store')
    .json({ status: 'UP', service: 'cloudops-platform', version: '1.0.0' });
};
