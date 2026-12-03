import favoritesRouter from "./routes/favorites.js";
import express from "express";
import cors from "cors";
import { getStockData } from "./services/stockService.js";
import {
    calculateGrowthRate,
    calculatePEGRatio
} from "./utils/calculations.js";


const app = express();

app.use(cors());  //frontend can access the backend api
app.use(express.json());
app.use("/api/favorites", favoritesRouter);

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "StockLens API is running"
    });
});

app.get("/api/stocks/:ticker", async (req, res) => {
    const ticker = req.params.ticker.trim().toUpperCase();

    if (!/^[A-Z0-9.-]{1,15}$/.test(ticker)) {
        return res.status(400).json({
            error: "Invalid ticker format"
        });
    }

    try {
        const stock = await getStockData(ticker);

        const growthRate = calculateGrowthRate(
            stock.annualNetIncome?.recentNetIncome,
            stock.annualNetIncome?.previousNetIncome
        );

        const pegRatio = calculatePEGRatio(
            stock.peRatio,
            growthRate
        );

        return res.status(200).json({
            ticker: stock.ticker,
            companyName: stock.companyName,
            industry: stock.industry,
            peRatio: stock.peRatio,
            growthRate: growthRate,
            pegRatio: pegRatio
        });

    } catch (error) {
        console.error("Stock retrieval error:", error.message);

        return res.status(error.status || 503).json({
            error: error.status
                ? error.message
                : "Stock service is temporarily unavailable"
        });
    }
});

export default app;
