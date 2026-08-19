// Problem 3 - Median of Two Sorted Arrays  |  15 Marks  | 15 Minutes
// Given two sorted integer arrays a[] and b[], find the median of the combined sorted array. You may conceptually merge the arrays, but the final answer should be the median value.
// If the total number of elements is even, return the average of the two middle elements.
// Input
// Output
// Explanation
// a = [3, 5, 6, 12, 15], b = [3, 4, 6, 10, 10, 12]
// 6
// Merged array has 11 elements; middle element is 6.
// a = [2, 3, 5, 8], b = [10, 12, 14, 16, 18, 20]
// 11
// Middle values are 10 and 12; average is 11.
// a = [], b = [2, 4, 5, 6]
// 4.5
// Middle values are 4 and 5; average is 4.5.
//  
// Constraints:
// 0 <= a.length, b.length <= 100000
// 1 <= a.length + b.length
// -1000000000 <= a[i], b[i] <= 1000000000
// Both arrays are sorted in non-decreasing order.

function findMedianSortedArrays(nums1, nums2) {
    if (nums1.length > nums2.length) return findMedianSortedArrays(nums2, nums1);

    const m = nums1.length, n = nums2.length;
    let imin = 0, imax = m;

    const half = Math.floor((m + n + 1) / 2);

    while (imin <= imax) {
        const i = Math.floor((imin + imax) / 2);
        const j = half - i;

        const ALeft = (i===0) ? -Infinity : nums1[i-1];
        const ARight = (i===m) ? Infinity : nums1[i];
        const BLeft = (j===0) ? -Infinity : nums2[j-1];
        const BRight = (j===n) ? Infinity : nums2[j];

        if (ALeft <= BRight && BLeft <= ARight) {
            if ((m + n) % 2 === 1) {
                return Math.max(ALeft, BLeft);
            } else {
                return (Math.max(ALeft, BLeft) + Math.min(ARight, BRight)) / 2;
            }
        }
        else if (ALeft > BRight) {
            imax = i - 1;
        } else {
            imin = i + 1;
        }
    }
}

console.log(findMedianSortedArrays([3, 5, 6, 12, 15], [3, 4, 6, 10, 10, 12]));
console.log(findMedianSortedArrays([2, 3, 5, 8], [10, 12, 14, 16, 18, 20]));
console.log(findMedianSortedArrays([], [2, 4, 5, 6]));