export function ScoreBadge({ score, compact = false }: { score: number; compact?: boolean }) {
  const tone = score >= 85 ? "excellent" : score >= 70 ? "good" : score >= 50 ? "watch" : "caution";
  return (
    <span className={`score-badge score-${tone} ${compact ? "score-compact" : ""}`} aria-label={`Trust score ${score} out of 100`}>
      <span>{score}</span><small>{compact ? "" : "/100"}</small>
    </span>
  );
}
