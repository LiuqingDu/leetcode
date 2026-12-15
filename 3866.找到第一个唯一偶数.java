/*
 * @lc app=leetcode.cn id=3866 lang=java
 *
 * [3866] 找到第一个唯一偶数
 */

// @lc code=start
class Solution {
    public int firstUniqueEven(int[] nums) {
        
        Map<Integer, Integer> cnt = new HashMap<>();
        for (int x : nums) {
            if (x % 2 == 0) {
                cnt.merge(x, 1, Integer::sum);
            }
        }

        for (int x : nums) {
            if (x % 2 == 0 && cnt.get(x) == 1) {
                return x;
            }
        }
        return -1;

    }
}
// @lc code=end

