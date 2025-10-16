const solution = require('./solution');

/**
 * Simple test framework
 */
function assertEqual(actual, expected, testName) {
  const actualStr = JSON.stringify(actual, Object.keys(actual).sort());
  const expectedStr = JSON.stringify(expected, Object.keys(expected).sort());
  
  if (actualStr === expectedStr) {
    console.log(`✓ PASS: ${testName}`);
    return true;
  } else {
    console.log(`✗ FAIL: ${testName}`);
    console.log(`  Expected: ${expectedStr}`);
    console.log(`  Actual: ${actualStr}`);
    return false;
  }
}

function runTests() {
  let passed = 0;
  let failed = 0;
  
  console.log('Running test suite...\n');
  
  // Test 1: Basic example - full week with proper aggregation
  const test1Input = {
    '2020-01-06': 10,   // Monday
    '2020-01-07': 20,   // Tuesday
    '2020-01-08': 30,   // Wednesday
    '2020-01-09': 40,   // Thursday
    '2020-01-10': 50,   // Friday
    '2020-01-11': 60,   // Saturday
    '2020-01-12': 70    // Sunday
  };
  const test1Expected = {
    'Mon': 10,
    'Tue': 20,
    'Wed': 30,
    'Thu': 40,
    'Fri': 50,
    'Sat': 60,
    'Sun': 70
  };
  
  if (assertEqual(solution(test1Input), test1Expected, 'Test 1: Basic full week aggregation')) {
    passed++;
  } else {
    failed++;
  }
  
  // Test 2: Missing days with interpolation
  const test2Input = {
    '2020-01-01': 6,    // Wednesday
    '2020-01-04': 12,   // Saturday
    '2020-01-05': 14,   // Sunday
    '2020-01-06': 2,    // Monday
    '2020-01-07': 4     // Tuesday
  };
  const test2Expected = {
    'Mon': 2,
    'Tue': 4,
    'Wed': 6,
    'Sat': 12,
    'Sun': 14,
    'Thu': 9,   // (6 + 12) / 2 = 9
    'Fri': 11   // (9 + 12) / 2 = 10.5 → 11
  };
  
  if (assertEqual(solution(test2Input), test2Expected, 'Test 2: Interpolation for missing days')) {
    passed++;
  } else {
    failed++;
  }
  
  // Test 3: Multiple dates on same day
  const test3Input = {
    '2020-01-06': 5,    // Monday
    '2020-01-07': 3,    // Tuesday
    '2020-01-08': 7,    // Wednesday
    '2020-01-09': 2,    // Thursday
    '2020-01-10': 8,    // Friday
    '2020-01-11': 4,    // Saturday
    '2020-01-12': 6,    // Sunday
    '2020-01-13': 10,   // Monday (again)
    '2020-01-14': 12    // Tuesday (again)
  };
  const test3Expected = {
    'Mon': 15,  // 5 + 10
    'Tue': 15,  // 3 + 12
    'Wed': 7,
    'Thu': 2,
    'Fri': 8,
    'Sat': 4,
    'Sun': 6
  };
  
  if (assertEqual(solution(test3Input), test3Expected, 'Test 3: Multiple dates on same day')) {
    passed++;
  } else {
    failed++;
  }
  
  // Test 4: Negative values
  const test4Input = {
    '2020-01-06': -10,  // Monday
    '2020-01-07': -5,   // Tuesday
    '2020-01-08': 15,   // Wednesday
    '2020-01-09': -20,  // Thursday
    '2020-01-10': 8,    // Friday
    '2020-01-11': -3,   // Saturday
    '2020-01-12': 12    // Sunday
  };
  const test4Expected = {
    'Mon': -10,
    'Tue': -5,
    'Wed': 15,
    'Thu': -20,
    'Fri': 8,
    'Sat': -3,
    'Sun': 12
  };
  
  if (assertEqual(solution(test4Input), test4Expected, 'Test 4: Negative values handling')) {
    passed++;
  } else {
    failed++;
  }
  
  // Test 5: Only Mon and Sun present
  const test5Input = {
    '2020-01-06': 10,   // Monday
    '2020-01-12': 20    // Sunday
  };
  const test5Expected = {
    'Mon': 10,
    'Sun': 20,
    'Tue': 15,   // (10 + 20) / 2 = 15
    'Wed': 18,   // (15 + 20) / 2 = 17.5 → 18
    'Thu': 19,   // (18 + 20) / 2 = 19
    'Fri': 20,   // (19 + 20) / 2 = 19.5 → 20
    'Sat': 20    // (20 + 20) / 2 = 20
  };
  
  if (assertEqual(solution(test5Input), test5Expected, 'Test 5: Only Mon and Sun present')) {
    passed++;
  } else {
    failed++;
  }
  
  // Test 6: Large values
  const test6Input = {
    '2020-01-06': 999999,
    '2020-01-07': -999999,
    '2020-01-08': 500000,
    '2020-01-09': -500000,
    '2020-01-10': 0,
    '2020-01-11': 123456,
    '2020-01-12': -654321
  };
  const test6Expected = {
    'Mon': 999999,
    'Tue': -999999,
    'Wed': 500000,
    'Thu': -500000,
    'Fri': 0,
    'Sat': 123456,
    'Sun': -654321
  };
  
  if (assertEqual(solution(test6Input), test6Expected, 'Test 6: Large values within constraints')) {
    passed++;
  } else {
    failed++;
  }
  
  // Test 7: Different year dates
  const test7Input = {
    '2023-05-15': 10,   // Monday
    '2023-05-16': 20,   // Tuesday
    '2023-05-17': 30,   // Wednesday
    '2023-05-18': 40,   // Thursday
    '2023-05-19': 50,   // Friday
    '2023-05-20': 60,   // Saturday
    '2023-05-21': 70    // Sunday
  };
  const test7Expected = {
    'Mon': 10,
    'Tue': 20,
    'Wed': 30,
    'Thu': 40,
    'Fri': 50,
    'Sat': 60,
    'Sun': 70
  };
  
  if (assertEqual(solution(test7Input), test7Expected, 'Test 7: Different year dates')) {
    passed++;
  } else {
    failed++;
  }
  
  // Test 8: Missing consecutive days with proper interpolation
  const test8Input = {
    '2020-01-06': 100,  // Monday
    '2020-01-10': 200,  // Friday
    '2020-01-12': 300   // Sunday
  };
  const test8Expected = {
    'Mon': 100,
    'Fri': 200,
    'Sun': 300,
    'Tue': 150,    // (100 + 200) / 2 = 150
    'Wed': 175,    // (150 + 200) / 2 = 175
    'Thu': 188,    // (175 + 200) / 2 = 187.5 → 188
    'Sat': 250     // (200 + 300) / 2 = 250
  };
  
  if (assertEqual(solution(test8Input), test8Expected, 'Test 8: Multiple missing consecutive days')) {
    passed++;
  } else {
    failed++;
  }
  
  // Test 9: Zero values
  const test9Input = {
    '2020-01-06': 0,
    '2020-01-07': 0,
    '2020-01-08': 0,
    '2020-01-09': 0,
    '2020-01-10': 0,
    '2020-01-11': 0,
    '2020-01-12': 0
  };
  const test9Expected = {
    'Mon': 0,
    'Tue': 0,
    'Wed': 0,
    'Thu': 0,
    'Fri': 0,
    'Sat': 0,
    'Sun': 0
  };
  
  if (assertEqual(solution(test9Input), test9Expected, 'Test 9: All zero values')) {
    passed++;
  } else {
    failed++;
  }
  
  // Test 10: Complex interpolation scenario
  const test10Input = {
    '2020-01-06': 50,   // Monday
    '2020-01-09': 80,   // Thursday
    '2020-01-12': 20    // Sunday
  };
  const test10Expected = {
    'Mon': 50,
    'Thu': 80,
    'Sun': 20,
    'Tue': 65,   // (50 + 80) / 2 = 65
    'Wed': 73,   // (65 + 80) / 2 = 72.5 → 73
    'Fri': 50,   // (80 + 20) / 2 = 50
    'Sat': 35    // (50 + 20) / 2 = 35
  };
  
  if (assertEqual(solution(test10Input), test10Expected, 'Test 10: Complex interpolation')) {
    passed++;
  } else {
    failed++;
  }
  
  console.log(`\n${'='.repeat(50)}`);
  console.log(`Test Results: ${passed} passed, ${failed} failed`);
  console.log(`${'='.repeat(50)}`);
  
  return failed === 0;
}

// Execute tests
if (require.main === module) {
  const success = runTests();
  process.exit(success ? 0 : 1);
}

module.exports = { runTests };