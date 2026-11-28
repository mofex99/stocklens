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