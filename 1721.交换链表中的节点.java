/*
 * @lc app=leetcode.cn id=1721 lang=java
 *
 * [1721] 交换链表中的节点
 */

// @lc code=start
/**
 * Definition for singly-linked list.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode() {}
 *     ListNode(int val) { this.val = val; }
 *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }
 * }
 */
class Solution {
    public ListNode swapNodes(ListNode head, int k) {
        ListNode first = head;
        // 1. 找到正数第 k 个节点
        for (int i = 1; i < k; i++) {
            first = first.next;
        }

        // 2. 利用快慢指针（距离相差 k-1 步）找到倒数第 k 个节点
        ListNode curr = first;
        ListNode second = head;
        while (curr.next != null) {
            curr = curr.next;
            second = second.next;
        }

        // 3. 交换两个节点的值
        int temp = first.val;
        first.val = second.val;
        second.val = temp;

        return head;
    }
}
// @lc code=end

