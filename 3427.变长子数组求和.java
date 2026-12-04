/*
 * @lc app=leetcode.cn id=3427 lang=java
 *
 * [3427] 变长子数组求和
 */

// @lc code=start
class Solution {
    public int subarraySum(int[] nums) {
        
        int ans = 0;
        for (int i = 0; i < nums.length; i++) {
            for (int j = Math.max(i - nums[i], 0); j <= i; j++) {
                ans += nums[j];
            }
        }
        return ans;

    }
}
// @lc code=end

