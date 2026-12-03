import express from "express";

import {
    addFavorite,
    getFavorites,
    deleteFavorite
} from "../services/favoritesService.js";

const router = express.Router();

router.post("/", async (req, res) => {
    const stock = req.body;

    if (
        typeof stock?.ticker !== "string" ||
        !/^[A-Z0-9.-]{1,15}$/i.test(stock.ticker.trim()) ||
        typeof stock.companyName !== "string" ||
        !stock.companyName.trim() ||
        (stock.industry != null &&
            typeof stock.industry !== "string") ||
        ["peRatio", "growthRate", "pegRatio"].some(
            key => stock[key] != null &&
                !Number.isFinite(stock[key])
        )
    ) {
        return res.status(400).json({
            error: "Invalid stock information"
        });
    }

    try {
        const favorite = await addFavorite(stock);
        return res.status(201).json(favorite);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Unable to save favorite stock"
        });
    }
});

router.get("/", async (req, res) => {
    const { industry } = req.query;

    if (industry !== undefined && typeof industry !== "string") {
        return res.status(400).json({
            error: "Invalid industry filter"
        });
    }

    try {
        const favorites = await getFavorites(industry);
        return res.status(200).json(favorites);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Unable to retrieve favorites"
        });
    }
});

router.delete("/:ticker", async (req, res) => {
    try {
        await deleteFavorite(req.params.ticker);
        return res.status(200).json({
            message: "Favorite removed successfully"
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Unable to remove favorite"
        });
    }
});

export default router;