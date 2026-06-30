export async function withDbFallback<T>(
  action: () => Promise<T>,
  fallback: T
): Promise<T> {
  try {
    return await action();
  } catch (error) {
    console.error("Database request failed, using fallback data:", error);
    return fallback;
  }
}
