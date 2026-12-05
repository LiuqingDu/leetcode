/*
 * @lc app=leetcode.cn id=2008 lang=javascript
 *
 * [2008] 出租车的最大盈利
 */

// @lc code=start
/**
 * @param {number} n
 * @param {number[][]} rides
 * @return {number}
 */
var maxTaxiEarnings = function(n, rides) {
    rides.sort((a, b) => a[1] - b[1]);
    const m = rides.length;
    const dp = new Array(m + 1).fill(0);
    for (let i = 0; i < m; i++) {
        let j = binarySearch(rides, i, rides[i][0]);
        dp[i + 1] = Math.max(dp[i], dp[j] + rides[i][1] - rides[i][0] + rides[i][2]);
    }
    return dp[m];
};

const binarySearch = function(arr, high, target) {
    let low = 0;
    while (low < high) {
        let mid = low + Math.floor((high - low) / 2);
        if (arr[mid][1] > target) {
            high = mid;
        } else {
            low = mid + 1;
        }
    }
    return low;
}

// @lc code=end

