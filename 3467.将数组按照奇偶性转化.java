/*
 * @lc app=leetcode.cn id=3467 lang=java
 *
 * [3467] 将数组按照奇偶性转化
 */

// @lc code=start
class Solution {
    public int[] transformArray(int[] nums) {
        
        int[] cnt = new int[2];
        for (int x : nums) {
            cnt[x % 2]++;
        }
        Arrays.fill(nums, 0, cnt[0], 0);
        Arrays.fill(nums, cnt[0], nums.length, 1);
        return nums;
    }
}
// @lc code=end

