import { describe, it, expect } from "vitest";

import {
    calculateGrowthRate,
    calculatePEGRatio
} from "../utils/calculations.js";

describe("Growth Rate Calculation", () => {
    it("calculates positive growth", () => {
        expect(calculateGrowthRate(130, 100)).toBeCloseTo(30);
    });

    it("calculates negative growth", () => {
        expect(calculateGrowthRate(80, 100)).toBeCloseTo(-20);
    });

    it("calculates zero growth", () => {
        expect(calculateGrowthRate(100, 100)).toBe(0);
    });

    it("handles division by zero", () => {
        expect(calculateGrowthRate(100, 0)).toBeNull();
    });

    it("handles negative previous income", () => {
        expect(calculateGrowthRate(100, -50)).toBeNull();
    });

    it("handles missing financial data", () => {
        expect(calculateGrowthRate(null, 100)).toBeNull();
    });
});

describe("PEG Ratio Calculation", () => {
    it("calculates PEG below one", () => {
        expect(calculatePEGRatio(20, 25)).toBeCloseTo(0.8);
    });

    it("calculates PEG above one", () => {
        expect(calculatePEGRatio(40, 20)).toBe(2);
    });

    it("calculates PEG equal to one", () => {
        expect(calculatePEGRatio(20, 20)).toBe(1);
    });

    it("handles zero growth", () => {
        expect(calculatePEGRatio(20, 0)).toBeNull();
    });

    it("handles negative growth", () => {
        expect(calculatePEGRatio(20, -10)).toBeNull();
    });

    it("handles missing P/E ratio", () => {
        expect(calculatePEGRatio(null, 20)).toBeNull();
    });

    it("handles negative P/E ratio", () => {
        expect(calculatePEGRatio(-10, 20)).toBeNull();
    });
});