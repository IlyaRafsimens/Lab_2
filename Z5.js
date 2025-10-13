function primeFactors(n) {
    const factors = {};
    let divisor = 2;
    
    while (n > 1) {
        if (n % divisor === 0) {
            factors[divisor] = (factors[divisor] || 0) + 1;
            n /= divisor;
        } else {
            divisor++;
        }
    }
    
    return Object.entries(factors)
        .map(([p, c]) => c > 1 ? `(${p}**${c})` : `(${p})`)
        .join('');
}