function longestSubArray(arr, k) {
    const firstIndex = new Map();
    firstIndex.set(0, -1);
    let prefix = 0;
    let maxLen = 0;

    for (let i = 0; i<arr.length; ++i) {
        prefix += arr[i];
        if (!firstIndex.has(prefix)) firstIndex.set(prefix, i);
        const need = prefix - k;

        if (firstIndex.has(need)) {
            maxLen = Math.max(maxLen, i - firstIndex.get(need));
        }
    }
    return maxLen;
}

console.log(longestSubArray([10, 5, 2, 7, 1, -10], 15));
console.log(longestSubArray([-5, 8, -14, 2, 4, 12], -5));
console.log(longestSubArray([10, -10, 20, 30], 5));