class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s: string, t: string): string {
        if (s.length < t.length) return "";

        const need = new Map();
        let missing = t.length;

        for (const char of t) {
            need.set(char, (need.get(char) ?? 0) + 1);
        }

        let left = 0;

        let bestLeft = 0;
        let bestRight = 0;
        let min = Infinity;

        for (let right = 0; right < s.length; right++) {
            const char = s[right];

            if (need.get(char) > 0) {
                missing--;
            }

            need.set(char, (need.get(char) ?? 0) - 1);

            while (missing === 0) {
                if (right - left < min) {
                    bestLeft = left;
                    bestRight = right;
                    min = right - left;
                }

                const leftChar = s[left];
                need.set(leftChar, need.get(leftChar) + 1);
                left++;
                if (need.get(leftChar) > 0) missing++;
            }
        }

        return min === Infinity ? '' : s.slice(bestLeft, bestRight + 1);
    }
}
