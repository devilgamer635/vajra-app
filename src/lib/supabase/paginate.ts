export async function fetchAllRowsInChunks<T>(
  buildQuery: (
    from: number,
    to: number
  ) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>
): Promise<T[]> {
  const chunkSize = 1000;
  const allRows: T[] = [];
  let from = 0;

  while (true) {
    const { data, error } = await buildQuery(from, from + chunkSize - 1);
    if (error) {
      throw new Error(error.message);
    }
    const batch = data ?? [];
    allRows.push(...batch);
    if (batch.length < chunkSize) {
      break;
    }
    from += chunkSize;
  }

  return allRows;
}