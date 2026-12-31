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
     * @return {void}
     */
    reorderList(head: ListNode | null): void {
        // Get the middle
        let slow = head;
        let fast = head;

        while (fast !== null && fast.next !== null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        // Reverse the 2nd half
        // slow = 3 -> 4 -> 5 -> 6 -> null
        let curr = slow.next;
        slow.next = null;
        let prev = null;

        while (curr !== null) {
            let temp = curr.next;
            curr.next = prev;
            prev = curr;
            curr = temp;
        }

        // Join 1st half and 2nd half
        let first = head;
        let second = prev;

        while (second !== null) {
            let tempA = first.next;
            let tempB = second.next;

            first.next = second;
            second.next = tempA;

            first = tempA;
            second = tempB;
        }
    }
}
