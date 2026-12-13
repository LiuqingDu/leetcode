/*
 * @lc app=leetcode.cn id=3492 lang=java
 *
 * [3492] 船上可以装载的最大集装箱数量
 */

// @lc code=start
class Solution {
    public int maxContainers(int n, int w, int maxWeight) {
        
        return Math.min(maxWeight / w, n * n);
    }
}
// @lc code=end

