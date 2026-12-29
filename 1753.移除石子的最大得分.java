/*
 * @lc app=leetcode.cn id=1753 lang=java
 *
 * [1753] 移除石子的最大得分
 */

// @lc code=start
class Solution {
    public int maximumScore(int a, int b, int c) {
        
        int sum = a + b + c;
        int maxVal = Math.max(Math.max(a, b), c);
        return Math.min(sum - maxVal, sum / 2);

    }
}
// @lc code=end

