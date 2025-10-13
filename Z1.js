function createPhoneNumber(numbers) {
    return `(${numbers.slice(0,3).join('')}) ${numbers.slice(3,6).join('')}-${numbers.slice(6).join('')}`;
}

function canBeSumOfTwoCubesInTwoWays(n) {
  const ways = [];
  const max = Math.floor(Math.cbrt(n)) + 1;
  
  for (let a = 1; a <= max; a++) {
    for (let b = a + 1; b <= max; b++) {
      if (a**3 + b**3 === n) {
        ways.push([a, b]);
      }
    }
  }
  
  return ways.length >= 2 && new Set(ways.flat()).size === 4;
}

console.log(createPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]));
console.log(canBeSumOfTwoCubesInTwoWays(1729));
console.log(canBeSumOfTwoCubesInTwoWays(4104)); 
console.log(canBeSumOfTwoCubesInTwoWays(42));  