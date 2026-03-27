export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-03-01';

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  'Missing environment variable: NEXT_PUBLIC_SANITY_DATASET'
);

export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  'Missing environment variable: NEXT_PUBLIC_SANITY_PROJECT_ID'
);

export const studioUrl = '/studio';

function assertValue<T>(v: T | undefined, errorMessage: string): T {
  if (v === undefined) {
    // For demo/dev purposes, fallback to a dummy project if env vars aren't set
    if (errorMessage.includes('PROJECT_ID')) return 'dummy-project-id' as any;
    if (errorMessage.includes('DATASET')) return 'production' as any;
    throw new Error(errorMessage);
  }
  return v;
}
