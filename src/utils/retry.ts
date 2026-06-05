export async function retry<T>(
operation: () => Promise<T>,
retries = 3,
delay = 2000
): Promise<T> {

let lastError: unknown;

for (
let attempt = 1;
attempt <= retries;
attempt++
) {

try {
  return await operation();
} catch (error) {

  lastError = error;

  if (attempt < retries) {

    await new Promise(resolve =>
      setTimeout(resolve, delay)
    );
  }
}


}

throw lastError;
}
