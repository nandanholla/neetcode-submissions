class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        let left = 0;
        let right = nums.length - 1;

        let minRecorded = Infinity;
        while (left <= right) {
            const mid = Math.floor((left + right) / 2);

            if (nums[mid] > nums[right]) {
                left = mid + 1;
                minRecorded = Math.min(minRecorded, nums[right]);
            } else {
                right = mid - 1;
                minRecorded = Math.min(minRecorded, nums[mid]);
            }
        }

        return minRecorded;
    }
}
