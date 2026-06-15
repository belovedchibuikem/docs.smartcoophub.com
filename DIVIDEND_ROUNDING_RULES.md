# Dividend distribution rounding

When declaring a proportional dividend pool:

1. Each member amount = `floor(pool × (units / total_units) × 100) / 100`
2. Remainder (if any) is added to the member with the **largest unit holding**
3. Sum of member amounts equals the declared pool (± floating point epsilon)

This is implemented in `DividendCalculationService::preview()` and `declare()`.
