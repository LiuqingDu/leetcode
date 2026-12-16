/*
 * @lc app=leetcode.cn id=1702 lang=javascript
 *
 * [1702] 修改后的最大二进制字符串
 */

// @lc code=start
/**
 * @param {string} binary
 * @return {string}
 */
var maximumBinaryString = function(binary) {
    
    const n = binary.length;
    const s = binary.split('');
    let j = 0;
    for (let i = 0; i < n; i++) {
        if (s[i] === '0') {
            while (j <= i || (j < n && s[j] === '1')) {
                j++;
            }
            if (j < n) {
                s[j] = '1';
                s[i] = '1';
                s[i + 1] = '0';
            }
        }
    }
    return s.join('');
};
// @lc code=end

