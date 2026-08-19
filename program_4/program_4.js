// Problem 4 - Count Smaller Elements on Right  |  15 Marks  | 15 Minutes
// Given an integer array arr[], return an array res[] where res[i] represents the number of elements smaller than arr[i] that appear to its right side.
// Elements equal to arr[i] should not be counted as smaller.
// Input
// Output
// Explanation
// arr = [12, 1, 2, 3, 0, 11, 4]
// [6, 1, 1, 1, 0, 1, 0]
// For 12, six smaller elements appear on its right. For 1, only 0 is smaller.
// arr = [1, 2, 3, 4, 5]
// [0, 0, 0, 0, 0]
// No element has a smaller value on its right.
// arr = [5, 2, 6, 1]
// [2, 1, 1, 0]
// For 5, smaller elements are 2 and 1; for 2, smaller element is 1.
//  
// Constraints:
// 1 <= arr.length <= 100000
// 0 <= arr[i] <= 1000000000

function countSmaller(nums) {
    const n = nums.length;
    if (n === 0) return [];

    const vals = Array.from(new Set(nums)).sort((a, b) => a - b);
    const ranks = new Map();
    for (let i = 0; i < vals.length; ++i) {
        ranks.set(vals[i], i + 1);
    }

    class BIT {
        constructor(size) {
            this.n = size;
            this.bit = new Array(size + 1).fill(0);
        }
        update (i, delta) {
            while (i <= this.n) {
                this.bit[i] += delta;
                i += i & -i;
            }
        }
        query(i) {
            let s = 0;
            while (i > 0) {
                s += this.bit[i];
                i -= i & -i;
            }
            return s;
        }
    }

    const bit = new BIT(vals.length);
    const res = new Array(n);

    for (let i = n-1; i>=0; --i) {
        const r = ranks.get(nums[i]);
        res[i] = bit.query(r-1);
        bit.update(r, 1);
    }
    return res;
}

console.log(countSmaller([12, 1, 2, 3, 0, 11, 4]));
console.log(countSmaller([1, 2, 3, 4, 5]));
console.log(countSmaller([5, 2, 6, 1]));