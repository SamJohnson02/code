const gridTraveler = (m,n, memo={}) => {
    const key = m + ',' + n;

    if (key in memo) return memo[key];
    if (m === 1 && n === 1) return 1;
    if (m === 0 || n === 0) return 0;

    memo[key] = gridTraveler(m-1, n, memo) + gridTraveler(m, n-1, memo);
    return memo[key];
};

console.log(gridTraveler(1,1));
console.log(gridTraveler(2,2));
console.log(gridTraveler(3,3));
console.log(gridTraveler(4,4));
console.log(gridTraveler(5,5));
console.log(gridTraveler(6,6));
console.log(gridTraveler(7,7));
console.log(gridTraveler(8,8));
console.log(gridTraveler(9,9));
console.log(gridTraveler(10,10));
console.log(gridTraveler(11,11));
console.log(gridTraveler(12,12));
console.log(gridTraveler(13,13));
console.log(gridTraveler(14,14));
console.log(gridTraveler(15,15));
