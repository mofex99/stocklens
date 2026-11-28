export function calculateGrowthRate(recentNetIncome, previousNetIncome) {
    if (
        !Number.isFinite(recentNetIncome) ||
        !Number.isFinite(previousNetIncome) ||
        previousNetIncome <= 0
    ) {
        return null;
    }

    return (
        (recentNetIncome - previousNetIncome) /
        previousNetIncome
    ) * 100;
}

export function calculatePEGRatio(peRatio, growthRate) {
    if (
        !Number.isFinite(peRatio) ||
        !Number.isFinite(growthRate) ||
        peRatio <= 0 ||
        growthRate <= 0
    ) {
        return null;
    }

    return peRatio / growthRate;
}