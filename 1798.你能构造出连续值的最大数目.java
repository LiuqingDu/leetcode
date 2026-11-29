/*
 * @lc app=leetcode.cn id=1798 lang=java
 *
 * [1798] 你能构造出连续值的最大数目
 */

// @lc code=start
class Solution {
    public int getMaximumConsecutive(int[] coins) {
        
        int res = 1;
        Arrays.sort(coins);
        for (int i : coins) {
            if (i > res) {
                break;
            }
            res += i;
        }
        return res;

    }
}
// @lc code=end

