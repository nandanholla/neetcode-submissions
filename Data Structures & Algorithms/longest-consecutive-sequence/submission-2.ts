class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const lookup = new Set(nums);
        let longest = 0;

        for(let num of lookup) {
            if(!lookup.has(num - 1)) {
                let val = num;
                let count = 0;
                while(lookup.has(val)) {
                    longest = Math.max(longest, ++count);
                    val++;
                }
            } 
            longest = Math.max(longest, 1);
        }

        return longest
    }
}
