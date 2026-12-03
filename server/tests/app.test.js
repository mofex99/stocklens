import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";

import app from "../app.js";
import { getStockData } from "../services/stockService.js";

import {
    addFavorite,
    getFavorites,
    deleteFavorite
} from "../services/favoritesService.js";

vi.mock("../services/stockService.js");

vi.mock("../services/favoritesService.js");

const stock = {
    ticker: "AAPL",
    companyName: "Apple Inc.",
    industry: "Consumer Electronics",
    peRatio: 20,
    growthRate: 25,
    pegRatio: 0.8
};

beforeEach(() => {
    vi.resetAllMocks();
});

describe("Stock API", () => {
    it("returns a successful health response", async () => {
        const res = await request(app).get("/api/health");

        expect(res.status).toBe(200);
        expect(res.body.status).toBe("OK");
    });

    it("retrieves stock data and calculates metrics", async () => {
        getStockData.mockResolvedValue({
            ...stock,
            annualNetIncome: {
                recentNetIncome: 125,
                previousNetIncome: 100
            }
        });

        const res = await request(app).get("/api/stocks/AAPL");

        expect(res.status).toBe(200);
        expect(res.body.growthRate).toBe(25);
        expect(res.body.pegRatio).toBeCloseTo(0.8);
    });

    it("rejects malformed tickers", async () => {
        const res = await request(app).get("/api/stocks/ABC%24");

        expect(res.status).toBe(400);
    });

    it("handles nonexistent stocks", async () => {
        getStockData.mockRejectedValue(
            Object.assign(new Error("Stock not found"), {
                status: 404
            })
        );

        const res = await request(app).get("/api/stocks/INVALID");

        expect(res.status).toBe(404);
    });

    it("handles financial service failures", async () => {
        getStockData.mockRejectedValue(
            new Error("Service unavailable")
        );

        const res = await request(app).get("/api/stocks/AAPL");

        expect(res.status).toBe(503);
    });
});

describe("Favorites API", () => {
    it("saves a favorite stock", async () => {
        addFavorite.mockResolvedValue(stock);

        const res = await request(app)
            .post("/api/favorites")
            .send(stock);

        expect(res.status).toBe(201);
        expect(res.body.ticker).toBe("AAPL");
    });

    it("rejects invalid favorite data", async () => {
        const res = await request(app)
            .post("/api/favorites")
            .send({});

        expect(res.status).toBe(400);
    });

    it("retrieves favorite stocks", async () => {
        getFavorites.mockResolvedValue([stock]);

        const res = await request(app).get("/api/favorites");

        expect(res.status).toBe(200);
        expect(res.body).toHaveLength(1);
    });

    it("filters favorites by industry", async () => {
        getFavorites.mockResolvedValue([stock]);

        const res = await request(app)
            .get("/api/favorites")
            .query({ industry: "Consumer Electronics" });

        expect(res.status).toBe(200);
        expect(getFavorites).toHaveBeenCalledWith(
            "Consumer Electronics"
        );
    });

    it("deletes a favorite stock", async () => {
        deleteFavorite.mockResolvedValue(undefined);

        const res = await request(app)
            .delete("/api/favorites/AAPL");

        expect(res.status).toBe(200);
        expect(deleteFavorite).toHaveBeenCalledWith("AAPL");
    });
});