return (
    <table id="result">
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {results.map((row) => {
          const capital = initial + annual * row.year;
          return (
            <tr key={row.year}>
              <td>{row.year}</td>
              <td>{formatter.format(row.valueEndOfYear)}</td>
              <td>{formatter.format(row.interest)}</td>
              <td>{formatter.format(row.valueEndOfYear - capital)}</td>
              <td>{formatter.format(capital)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );

  import { calculateInvestmentResults, formatter } from '../util/investment.js';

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