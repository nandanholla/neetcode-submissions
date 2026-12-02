class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        let seen: Set<string> = new Set();
        let max = 0;
        let left = 0;

        for (let right = 0; right < s.length; right++) {
            while (seen.has(s[right])) {
                seen.delete(s[left]);
                left++;
            }

            seen.add(s[right]);
            max = Math.max(max, right - left + 1);
        }

        return max;
    }
}
