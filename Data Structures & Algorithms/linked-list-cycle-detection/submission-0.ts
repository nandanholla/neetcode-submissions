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
     * @return {boolean}
     */
    hasCycle(head: ListNode | null): boolean {
        if(head === null) return false;

        let slow = head;
        let fast = head.next;

        while(true) {
            if(fast === null) return false;

            if(fast === slow) return true;

            slow = slow?.next ?? null;
            fast = fast?.next?.next ?? null;
        }
    }
}
