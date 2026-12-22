/*
 * @lc app=leetcode.cn id=3467 lang=javascript
 *
 * [3467] 将数组按照奇偶性转化
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var transformArray = function(nums) {
    
    let cnt = [0, 0];

    for (let x of nums) {
        cnt[x % 2]++;
    }

    nums.fill(0, 0, cnt[0]);
    nums.fill(1, cnt[0], nums.length);

    return nums;
};
// @lc code=end

