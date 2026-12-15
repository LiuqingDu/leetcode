/*
 * @lc app=leetcode.cn id=3866 lang=javascript
 *
 * [3866] 找到第一个唯一偶数
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var firstUniqueEven = function(nums) {
    
    const cnt = new Map();

    // 统计所有偶数的出现次数
    for (const x of nums) {
        if (x % 2 === 0) {
            cnt.set(x, (cnt.get(x) || 0) + 1);
        }
    }

    // 找到第一个出现次数为 1 的偶数
    for (const x of nums) {
        if (x % 2 === 0 && cnt.get(x) === 1) {
            return x;
        }
    }

    return -1;
};
// @lc code=end

