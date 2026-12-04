/*
 * @lc app=leetcode.cn id=3427 lang=javascript
 *
 * [3427] 变长子数组求和
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var subarraySum = function(nums) {
    let res = 0;
    for (let i = 0; i < nums.length; i++) {
        for (let j = Math.max(i - nums[i], 0); j <= i; j++) {
            res += nums[j];
        }
    }
    return res;
};
// @lc code=end

