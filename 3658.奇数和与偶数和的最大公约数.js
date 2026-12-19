/*
 * @lc app=leetcode.cn id=3658 lang=javascript
 *
 * [3658] 奇数和与偶数和的最大公约数
 */

// @lc code=start
/**
 * @param {number} n
 * @return {number}
 */
var gcdOfOddEvenSums = function(n) {
    
    const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
    return gcd(n * n, n * (n + 1));

};
// @lc code=end

