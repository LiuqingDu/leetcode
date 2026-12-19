/*
 * @lc app=leetcode.cn id=3658 lang=java
 *
 * [3658] 奇数和与偶数和的最大公约数
 */

// @lc code=start
class Solution {
    private int gcd(int x, int y) {
        return y == 0 ? x : gcd(y, x % y);
    }

    public int gcdOfOddEvenSums(int n) {
        return gcd(n * n, n * (n + 1));
    }

}
// @lc code=end

