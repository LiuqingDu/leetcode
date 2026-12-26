/*
 * @lc app=leetcode.cn id=1721 lang=javascript
 *
 * [1721] 交换链表中的节点
 */

// @lc code=start
/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} k
 * @return {ListNode}
 */
var swapNodes = function(head, k) {
    let first = head;
    // 1. 找到正数第 k 个节点
    for (let i = 1; i < k; i++) {
        first = first.next;
    }

    // 2. curr 走到尾节点时，second 刚好在倒数第 k 个节点
    let curr = first;
    let second = head;
    while (curr.next !== null) {
        curr = curr.next;
        second = second.next;
    }

    // 3. 解构赋值交换节点的值
    [first.val, second.val] = [second.val, first.val];

    return head;
};
// @lc code=end

