export async function sleep(
milliseconds: number
): Promise<void> {
return new Promise(resolve =>
setTimeout(resolve, milliseconds)
);
}

export function getRandomDelay(
minSeconds: number,
maxSeconds: number
): number {

return (
Math.floor(
Math.random() *
(maxSeconds - minSeconds + 1)
) + minSeconds
);
}
