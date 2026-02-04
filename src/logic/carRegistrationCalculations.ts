export interface CarRegistrationInput {
    vehicleValue: number;
    vehicleAge: 'new' | 'mid' | 'old' | 'very_old';
    region: 'northeast' | 'southeast' | 'midwest' | 'southwest' | 'west';
    weightClass: 'light' | 'standard' | 'heavy' | 'truck';
}

export interface CarRegistrationResult {
    totalFeeLow: number;
    totalFeeHigh: number;
    baseFeeLow: number;
    baseFeeHigh: number;
    regionalSurchargeLow: number;
    regionalSurchargeHigh: number;
    avgTotalFee: number;
}

export function calculateCarRegistration(input: CarRegistrationInput): CarRegistrationResult {
    const baseFeeRanges = {
        new: { low: 150, high: 350 },
        mid: { low: 100, high: 250 },
        old: { low: 50, high: 150 },
        very_old: { low: 30, high: 100 },
    } as const;

    const valueMultipliers = {
        new: { low: 0.003, high: 0.008 },
        mid: { low: 0.002, high: 0.006 },
        old: { low: 0.001, high: 0.004 },
        very_old: { low: 0.0005, high: 0.002 },
    } as const;

    const regionalSurcharges = {
        northeast: { low: 30, high: 80 },
        southeast: { low: 15, high: 45 },
        midwest: { low: 20, high: 55 },
        southwest: { low: 25, high: 60 },
        west: { low: 35, high: 90 },
    } as const;

    const weightMultipliers = {
        light: { low: 0.85, high: 0.95 },
        standard: { low: 1.0, high: 1.0 },
        heavy: { low: 1.10, high: 1.25 },
        truck: { low: 1.20, high: 1.45 },
    } as const;

    const baseFee = baseFeeRanges[input.vehicleAge];
    const valueMult = valueMultipliers[input.vehicleAge];
    const regional = regionalSurcharges[input.region];
    const weightMult = weightMultipliers[input.weightClass];

    const baseFeeLow = Math.round((baseFee.low + input.vehicleValue * valueMult.low) * weightMult.low);
    const baseFeeHigh = Math.round((baseFee.high + input.vehicleValue * valueMult.high) * weightMult.high);

    const regionalSurchargeLow = regional.low;
    const regionalSurchargeHigh = regional.high;

    const totalFeeLow = baseFeeLow + regionalSurchargeLow;
    const totalFeeHigh = baseFeeHigh + regionalSurchargeHigh;
    const avgTotalFee = Math.round((totalFeeLow + totalFeeHigh) / 2);

    return {
        totalFeeLow,
        totalFeeHigh,
        baseFeeLow,
        baseFeeHigh,
        regionalSurchargeLow,
        regionalSurchargeHigh,
        avgTotalFee,
    };
}
