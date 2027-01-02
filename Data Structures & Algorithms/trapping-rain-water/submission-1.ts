class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        let leftMax = 0;
        let rightMax = 0;

        let left = 0;
        let right = height.length - 1;

        let trapped = 0;

        while(left <= right) {
            const leftHeight = height[left];
            const rightHeight = height[right];

            if(leftHeight <= rightHeight) {
                leftMax = Math.max(leftMax, leftHeight);
                trapped+= leftMax - leftHeight;
                left++;
            } else {
                rightMax = Math.max(rightMax, rightHeight);
                trapped+= rightMax - rightHeight;
                right--;
            }
        }

        return trapped;
    }
}
