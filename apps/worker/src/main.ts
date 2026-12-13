async function main(): Promise<void> {
  console.info('Worker started. Waiting for a job source to be configured.');

  // Keep the idle worker alive until a job source owns the event loop.
  const idleHandle = setInterval(() => {}, 60_000);

  await new Promise<void>((resolve) => {
    const stop = (): void => {
      process.off('SIGINT', stop);
      process.off('SIGTERM', stop);
      resolve();
    };

    process.once('SIGINT', stop);
    process.once('SIGTERM', stop);
  });

  clearInterval(idleHandle);
  console.info('Worker stopped.');
}

void main();
