const STOCK_SERVICE_URL =
    process.env.STOCK_SERVICE_URL || "http://localhost:5001";

export async function getStockData(ticker) {
    const response = await fetch(
        `${STOCK_SERVICE_URL}/stocks/${encodeURIComponent(ticker)}`,
        { signal: AbortSignal.timeout(15000) }
    );

    const data = await response.json();

    if (!response.ok) {
        const error = new Error(data.error || "Unable to retrieve stock");
        error.status = response.status;
        throw error;
    }

    return data;
}
