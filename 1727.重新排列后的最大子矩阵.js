/*
 * @lc app=leetcode.cn id=1727 lang=javascript
 *
 * [1727] 重新排列后的最大子矩阵
 */

// @lc code=start
/**
 * @param {number[][]} matrix
 * @return {number}
 */
var largestSubmatrix = function(matrix) {
    
    const m = matrix.length, n = matrix[0].length;
    let maxArea = 0;
    
    for (let i = 1; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (matrix[i][j] === 1) {
                matrix[i][j] += matrix[i - 1][j];
            }
        }
    }
    
    for (let i = 0; i < m; i++) {
        matrix[i].sort((a, b) => b - a);
        for (let j = 0; j < n; j++) {
            maxArea = Math.max(maxArea, (j + 1) * matrix[i][j]);
        }
    }
    
    return maxArea;
};
// @lc code=end

