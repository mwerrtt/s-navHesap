export type CalculationStatus = "CAN_PASS" | "ALREADY_SAFE" | "IMPOSSIBLE";

export interface GradeCalculationInput {
  midtermScore: number;
  projectScore: number;
  targetScore: number;
  midtermWeight: number;
  projectWeight: number;
  finalWeight: number;
}

export interface GradeCalculationResult {
  requiredFinalScore: number;
  currentWeightedScore: number;
  status: CalculationStatus;
}

function roundToTwo(value: number): number {
  return Math.round(value * 100) / 100;
}

export function calculateRequiredFinal(
  input: GradeCalculationInput
): GradeCalculationResult {
  const {
    midtermScore,
    projectScore,
    targetScore,
    midtermWeight,
    projectWeight,
    finalWeight,
  } = input;

  const midtermRatio = midtermWeight / 100;
  const projectRatio = projectWeight / 100;
  const finalRatio = finalWeight / 100;

  const currentWeightedScore = roundToTwo(
    midtermScore * midtermRatio + projectScore * projectRatio
  );

  const requiredFinalScore = roundToTwo(
    (targetScore - projectScore * projectRatio - midtermScore * midtermRatio) /
      finalRatio
  );

  let status: CalculationStatus = "CAN_PASS";

  if (requiredFinalScore <= 0) {
    status = "ALREADY_SAFE";
  } else if (requiredFinalScore > 100) {
    status = "IMPOSSIBLE";
  }

  return {
    requiredFinalScore,
    currentWeightedScore,
    status,
  };
}

export function getStatusMessage(
  status: CalculationStatus,
  requiredFinalScore: number
): string {
  switch (status) {
    case "ALREADY_SAFE":
      return "Rahat ol, bu hedef için finalden 0 alsan bile yetiyor.";
    case "IMPOSSIBLE":
      return "Bu hedef için finalden 100 alsan bile yetmiyor.";
    case "CAN_PASS":
      return `Finalden en az ${requiredFinalScore.toFixed(2)} alman gerekiyor.`;
  }
}

export function getStatusLabel(status: CalculationStatus): string {
  switch (status) {
    case "ALREADY_SAFE":
      return "Güvendesin";
    case "IMPOSSIBLE":
      return "İmkansız";
    case "CAN_PASS":
      return "Geçilebilir";
  }
}
