/*
 * @lc app=leetcode.cn id=3184 lang=java
 *
 * [3184] 构成整天的下标对数目 I
 */

// @lc code=start
class Solution {
    public int countCompleteDayPairs(int[] hours) {
        
        int ans = 0;
        for (int i = 1; i < hours.length; i++) {
            for (int j = 0; j < i; j++) {
                if ((hours[i] + hours[j]) % 24 == 0) {
                    ans++;
                }
            }
        }
        return ans;

    }
}
// @lc code=end

