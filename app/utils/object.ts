export function deepClean<T>(obj: T): T {
	if (Array.isArray(obj)) {
		return obj.map(deepClean).filter((v: unknown) => v !== undefined && v !== null && v !== "") as T;
	}

	if (obj && typeof obj === "object") {
		return Object.entries(obj).reduce((acc: T, [key, value]: [string, unknown]) => {
			const cleaned = deepClean(value);
			if (cleaned !== undefined && cleaned !== "") acc[key as keyof T] = cleaned;
			return acc;
		}, {} as T);
	}
	return obj;
}
