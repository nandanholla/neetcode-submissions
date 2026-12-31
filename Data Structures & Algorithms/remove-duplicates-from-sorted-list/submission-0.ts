/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    deleteDuplicates(head: ListNode | null): ListNode | null {
        let curr = head;
        while (curr !== null && curr.next !== null) {
            let temp = curr.next;
            if (curr.val === temp.val) {
                curr.next = temp.next;
            } else {
                curr = curr.next;
            }
        }

        return head;
    }
}
