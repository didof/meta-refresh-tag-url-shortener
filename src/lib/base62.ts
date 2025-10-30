const CHARSET =
    "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function toBase62(num: number): string {
    if (typeof num !== "number" || isNaN(num)) {
        throw new Error("Input must be a valid number.");
    }
    if (num === 0) {
        return CHARSET[0];
    }

    let resultArray: string[] = [];
    while (num > 0) {
        resultArray.unshift(CHARSET[num % 62]);
        num = Math.floor(num / 62);
    }
    return resultArray.join("");
}