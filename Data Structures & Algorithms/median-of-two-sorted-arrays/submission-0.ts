class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1: number[], nums2: number[]): number {
        const smallest = nums1.length < nums2.length ? nums1 : nums2;
        const largest = nums1.length >= nums2.length ? nums1 : nums2;
        return this.median(smallest, largest);
    }

    median(nums1: number[], nums2: number[]): number {
        const half = Math.floor((nums1.length + nums2.length + 1) / 2);

        let left = 0;
        let right = nums1.length;

        while (left <= right) {
            const i = Math.floor((left + right) / 2);
            const j = half - i;
          
            const nums1LeftEnd = nums1[i - 1] ?? -Infinity;
            const nums1RightStart = nums1[i] ?? Infinity;

            const nums2LeftEnd = nums2[j - 1] ?? -Infinity;
            const nums2RightStart = nums2[j] ?? Infinity;

            if (nums1LeftEnd <= nums2RightStart && nums2LeftEnd <= nums1RightStart) {
                const leftMax = Math.max(nums1LeftEnd, nums2LeftEnd);

                if ((nums1.length + nums2.length) % 2 === 1) return leftMax;

                const rightMin = Math.min(nums1RightStart, nums2RightStart);

                return (leftMax + rightMin) / 2;
            } else if (nums1LeftEnd > nums2RightStart) {
                right = i - 1;
            } else {
                left = i + 1;
            }
        }
    }
}
