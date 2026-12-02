export async function retry<T>(
  fn: () => Promise<T>,
  attempts: number,
  backoff: number,
): Promise<T> {
  let lastError: unknown;

  for (let i = 0; i < attempts; i++) {
    try {
      const result = await fn();
      return result;
    } catch (error) {
      lastError = error;

      if (i < attempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, backoff));
      }
    }
  }

  throw lastError;
}
