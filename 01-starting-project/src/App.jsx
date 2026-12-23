export default function Results({ input }) {
  const results = calculateInvestmentResults({
    initialInvestment: Number(input.initialInvestment),
    annualInvestment: Number(input.annualInvestment),
    expectedReturn: Number(input.expectedReturn),
    duration: Number(input.duration),
  });

  return (
    <p className="center">
      Value after year 1: {formatter.format(results[0].valueEndOfYear)}
    </p>
  );
}
<Results input={userInput} />