export const fcPlan = {
  initialFee: 300000,
  monthlyRoyalty: 10000,
  minimumContractMonths: 6,
} as const;

export const adHourlyRate = 5000;

export const formatFcFeeInManYen = (yen: number) => `${yen / 10000}万円`;
