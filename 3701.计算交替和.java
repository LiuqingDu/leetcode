/*
 * @lc app=leetcode.cn id=3701 lang=java
 *
 * [3701] 计算交替和
 */

// @lc code=start
class Solution {
    public int alternatingSum(int[] nums) {
        
        int ans = 0;
        for (int i = 0; i < nums.length; i++) {
            ans += i % 2 > 0 ? -nums[i] : nums[i];
        }
        return ans;

    }
}
// @lc code=end

