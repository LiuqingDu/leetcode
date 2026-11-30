/*
 * @lc app=leetcode.cn id=3701 lang=javascript
 *
 * [3701] 计算交替和
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var alternatingSum = function(nums) {
    let res = 0;

    for (let i = 0; i < nums.length; i++) {
        res += i % 2 > 0 ? -nums[i] : nums[i];
    }

    return res;
};
// @lc code=end

