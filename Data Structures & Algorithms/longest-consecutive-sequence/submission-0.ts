class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const seen = new Set(nums);
        let longest = 0;

        for (const num of seen) {
            if (seen.has(num - 1)) continue;

            let current = num;
            let count = 1;

            while(seen.has(current + 1)) {
                current++;
                count++;
            };

            longest = Math.max(count, longest);
        }

        return longest;
    }
}
