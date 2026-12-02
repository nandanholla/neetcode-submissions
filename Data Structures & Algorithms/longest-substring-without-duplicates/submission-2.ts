class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        if (!s.length) return 0;

        let max = 0;

        const seen = new Set();
        let left = 0;
        let right = 0;

        while (right < s.length) {
            if (!seen.has(s[right])) {
                seen.add(s[right]);
            } else {
                while (seen.has(s[right])) {
                    seen.delete(s[left]);
                    left++;
                }
                seen.add(s[right]);
            }
            max = Math.max(max, right - left + 1);
            right++;
        }

        return max;
    }
}
