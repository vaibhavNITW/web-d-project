# Day Aggregator Function

A JavaScript utility that transforms date-based dictionaries into day-of-week aggregated summaries with intelligent interpolation for missing days.

## Overview

This solution processes a dictionary where keys are dates (YYYY-MM-DD format) and values are integers. It produces a new dictionary where keys represent days of the week (Mon-Sun) and values are the sum of all integers that fall on those respective days.

## Features

- Aggregates values by day of the week
- Handles multiple dates falling on the same day
- Intelligently interpolates missing days using mean of adjacent days
- Supports date range from 1970-01-01 to 2100-01-01
- Handles integer values from -1,000,000 to 1,000,000

## Installation

1. Clone this repository:
```bash
git clone <your-repo-url>
cd day-aggregator
```

2. Ensure you have Node.js installed (v12 or higher recommended)

## Usage

```javascript
const solution = require('./solution');

const input = {
  '2020-01-01': 4,
  '2020-01-02': 4,
  '2020-01-03': 6,
  '2020-01-04': 8,
  '2020-01-05': 2,
  '2020-01-06': -6,
  '2020-01-07': 2,
  '2020-01-08': -2
};

const result = solution(input);
console.log(result);
// Output: { Wed: 4, Thu: 4, Fri: 6, Sat: 8, Sun: 2, Mon: -6, Tue: 0 }
```

## Function Behavior

### Basic Aggregation
When all seven days of the week are present in the input, the function simply sums up values for each day:

```javascript
const input = {
  '2020-01-06': 10,  // Monday
  '2020-01-13': 5    // Also Monday
};
// Result: { Mon: 15 }
```

### Interpolation for Missing Days
When certain days are missing from the input, the function calculates their values as the mean (average) of the previous and next available days:

```javascript
const input = {
  '2020-01-01': 6,   // Wednesday
  '2020-01-04': 12,  // Saturday
  '2020-01-05': 14   // Sunday
};
// Thu is missing, so it becomes: (6 + 12) / 2 = 9
// Fri is missing, so it becomes: (12 + 14) / 2 = 13
```

## Running Tests

Execute the test suite to verify functionality:

```bash
node test.js
```

The test suite includes:
- Basic aggregation tests
- Interpolation scenarios
- Multiple dates on same day
- Negative value handling
- Edge cases with only Mon and Sun
- Large values within constraints
- Different year dates
- Zero value handling
- Complex interpolation patterns

## Project Structure

```
.
├── solution.js          # Main solution function
├── test.js             # Comprehensive test suite
└── README.md           # Documentation
```

## Algorithm Explanation

1. **Initialize Data Structures**: Create maps to store sums and counts for each day of the week

2. **Parse and Aggregate**: Iterate through input dictionary
   - Convert date string to Date object
   - Determine day of week using `getDay()` method
   - Accumulate values for each day

3. **Build Result Object**: Add all days that have data from input

4. **Interpolate Missing Days**: For each missing day
   - Find nearest previous day with data
   - Find nearest next day with data
   - Calculate mean and round to nearest integer
   - Handle wrap-around cases (e.g., missing Mon when Sun has data)

## Time Complexity

- **O(n + d)** where:
  - n = number of entries in input dictionary
  - d = number of days to interpolate (max 7)

## Space Complexity

- **O(1)** constant space (always working with max 7 days)

## Assumptions

As per requirements:
- Input dictionary will always have at least Monday and Sunday
- Date keys are within range [1970-01-01 to 2100-01-01]
- Integer values are within range [-1,000,000 to 1,000,000]

## Example Scenarios

### Scenario 1: Complete Week
```javascript
Input: {'2020-01-06': 10, '2020-01-07': 20, ... '2020-01-12': 70}
Output: {'Mon': 10, 'Tue': 20, 'Wed': 30, 'Thu': 40, 'Fri': 50, 'Sat': 60, 'Sun': 70}
```

### Scenario 2: Sparse Data
```javascript
Input: {'2020-01-06': 100, '2020-01-10': 200, '2020-01-12': 300}
Output: {'Mon': 100, 'Tue': 125, 'Wed': 150, 'Thu': 175, 'Fri': 200, 'Sat': 250, 'Sun': 300}
```

## Contributing

Feel free to submit issues or pull requests if you find bugs or have suggestions for improvements.

## License

MIT License - feel free to use this code for educational or commercial purposes.