function topKFrequent(nums, k) {
    const freq = new Map();
    for (const num of nums) {
        freq.set(num, (freq.get(num) || 0) + 1);
    }

    const buckets = Array(nums.length+1).fill(null).map(() => []);
    for (const [num, count] of freq.entries()) {
        buckets[count].push(num);
    }

    const res = [];

    for (let i = buckets.length - 1; i >= 0 && res.length < k; --i) {
        for (const nums of buckets[i]) {
            res.push(nums);
            if (res.length === k) break;
        }
    }

    return res;
}

console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2));
console.log(topKFrequent([4, 4, 4, 6, 6, 7, 8, 8, 8, 8], 2));
console.log(topKFrequent([5, 5, 5, 5], 1));
console.log(topKFrequent([1, 2, 3, 4, 5], 3));