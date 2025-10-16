/**
 * Aggregates dictionary values by day of the week
 * @param {Object} D - Dictionary with date strings (YYYY-MM-DD) as keys and integers as values
 * @returns {Object} - Dictionary with day names as keys and aggregated values
 */
function solution(D) {
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const orderedDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dayMap = {};
  const dayCount = {};
  
  // Initialize structures
  orderedDays.forEach(day => {
    dayMap[day] = 0;
    dayCount[day] = 0;
  });
  
  // Parse dates and aggregate values by day of week
  for (const dateStr in D) {
    const parts = dateStr.split('-');
    const year = parseInt(parts[0]);
    const month = parseInt(parts[1]) - 1;
    const day = parseInt(parts[2]);
    const dateObj = new Date(year, month, day);
    const dayIndex = dateObj.getDay();
    const dayName = dayNames[dayIndex];
    
    dayMap[dayName] += D[dateStr];
    dayCount[dayName] += 1;
  }
  
  // Create result object with present days
  const result = {};
  orderedDays.forEach(day => {
    if (dayCount[day] > 0) {
      result[day] = dayMap[day];
    }
  });
  
  // Keep interpolating until all days are filled
  let iterations = 0;
  const maxIterations = 20;
  
  while (iterations < maxIterations) {
    let anyFilled = false;
    
    // Try to fill each missing day
    for (let i = 0; i < orderedDays.length; i++) {
      const currentDay = orderedDays[i];
      
      if (currentDay in result) {
        continue;
      }
      
      // Find previous and next days
      let prevDay = null;
      let prevValue = null;
      for (let j = 1; j <= 6; j++) {
        const idx = (i - j + 7) % 7;
        const checkDay = orderedDays[idx];
        if (checkDay in result) {
          prevDay = checkDay;
          prevValue = result[checkDay];
          break;
        }
      }
      
      let nextDay = null;
      let nextValue = null;
      for (let j = 1; j <= 6; j++) {
        const idx = (i + j) % 7;
        const checkDay = orderedDays[idx];
        if (checkDay in result) {
          nextDay = checkDay;
          nextValue = result[checkDay];
          break;
        }
      }
      
      // If we have both neighbors, interpolate
      if (prevValue !== null && nextValue !== null) {
        result[currentDay] = Math.round((prevValue + nextValue) / 2);
        anyFilled = true;
      }
    }
    
    if (!anyFilled) {
      break;
    }
    
    iterations++;
  }
  
  return result;
}

module.exports = solution;