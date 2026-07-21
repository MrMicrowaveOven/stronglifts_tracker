// Given a target bar weight, the bar's own weight, and the plates available,
// compute how many of each plate go on ONE side of the bar (assumes symmetric loading).
export function calculatePlates(targetWeight, barWeight, availablePlates) {
  const weightPerSide = (targetWeight - barWeight) / 2;

  if (weightPerSide <= 0) {
    return { perSide: [], achievable: targetWeight <= barWeight, remainder: 0 };
  }

  const sorted = [...availablePlates].sort((a, b) => b - a);
  let remaining = weightPerSide;
  const perSide = [];

  for (const plate of sorted) {
    // guard against float drift
    let count = 0;
    while (remaining - plate > -1e-6) {
      remaining = Math.round((remaining - plate) * 1000) / 1000;
      count += 1;
    }
    if (count > 0) perSide.push({ plate, count });
  }

  return {
    perSide,
    achievable: remaining <= 1e-6,
    remainder: Math.max(remaining, 0) * 2, // total unloadable weight, both sides
  };
}
