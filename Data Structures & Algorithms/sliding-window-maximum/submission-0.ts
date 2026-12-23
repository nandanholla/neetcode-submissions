class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums: number[], k: number): number[] {
        const result: number[] = [];
        const list: number[] = [];

        for (let rightIdx = 0; rightIdx < nums.length; rightIdx++) {
            let leftIdx = rightIdx - k + 1;

            // when window is valid and items are smaller than currnt item
            while (list.length > 0 && nums[list[list.length - 1]] < nums[rightIdx]) {
                list.pop();
            }
            list.push(rightIdx);

            // if the one which left the window is the biggest
            if (list[0] < leftIdx) {
                list.shift();
            }

            // window if full, we need to save the max
            if (leftIdx >= 0) {
                result.push(nums[list[0]]);
            }
        }

        return result;
    }
}
