/*
 * @lc app=leetcode.cn id=1798 lang=javascript
 *
 * [1798] 你能构造出连续值的最大数目
 */

// @lc code=start
/**
 * @param {number[]} coins
 * @return {number}
 */
var getMaximumConsecutive = function(coins) {
    
    let res = 1;
    coins.sort((a, b) => a - b);
    for (const i of coins) {
        if (i > res) {
            break;
        }
        res += i;
    }
    return res;

};
// @lc code=end

