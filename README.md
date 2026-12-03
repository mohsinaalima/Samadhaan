# Credit Samadhaan Loan EMI Calculator

A responsive loan EMI calculator frontend built for Credit Samadhaan. Enter a loan amount, annual interest rate, and tenure to see the estimated monthly EMI, total interest, and total repayment in Indian rupees.

**Live app:** [samadhaanassignment.vercel.app](https://samadhaanassignment.vercel.app/)

## Features

- Live EMI, total interest, and total payment estimates
- Zero-interest calculation
- Input validation with field-specific accessible messages
- Results hidden while inputs are invalid or cannot be represented safely
- Reset to the example loan values
- Responsive layout for narrow and wide screens
- INR formatting using the `en-IN` locale

## Technologies

- React
- TypeScript
- Vite
- Tailwind CSS 4

## EMI formula

For a positive annual interest rate:

```text
monthly rate = annual rate / 1200
EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)
```

For zero interest:

```text
EMI = P / N
```

Where `P` is the principal, `R` is the monthly interest rate as a decimal, and `N` is the tenure in months. Total payment is `EMI × N`; total interest is `total payment - P`. Calculations keep full JavaScript number precision, and values are formatted for display only.

## Validation rules

- Loan amount is required, finite, and greater than zero.
- Annual interest rate is required, finite, and zero or greater.
- Tenure is required, finite, a positive whole number, and within JavaScript's safe integer range.
- Whitespace-only values, negative values, decimal tenure, and non-finite numbers are rejected.
- If valid input values still produce an unrepresentable or invalid result, the results are hidden and the user is asked to reduce the inputs.
- Field errors appear after the corresponding input is blurred. Reset restores the example values and clears touched state.

## Project structure

```text
src/
  components/
    EmiResults.tsx
    LoanForm.tsx
  utils/
    calculateEmi.ts
  App.tsx
  index.css
  main.tsx
```

## Installation

Use Node.js and npm, then install the dependencies from the lockfile:

```bash
npm ci
```

## Run locally

Start the Vite development server:

```bash
npm run dev
```

Create and type-check a production build:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

## Testing performed

- Independently recalculated the two requested loan examples with Python's decimal arithmetic and compared them with the utility results.
- Exercised validation cases for blank and whitespace-only values, negative amount and rate, zero and negative tenure, fractional tenure, non-numeric/non-finite values, and oversized values.
- Confirmed that repeated value updates derive fresh results and that reset restores the initial values and clears touched state by reviewing the React state handlers. These interactions were not driven in a browser.
- Ran `npm run build` and `npm run lint` successfully.
- No automated browser, viewport, or accessibility audit was available in the project setup; responsive behavior and semantic/accessibility attributes were reviewed in the source.

## Screenshots

### Loan EMI Calculator

![Credit Samadhaan Loan EMI Calculator interface](public/ui/ui.png)
