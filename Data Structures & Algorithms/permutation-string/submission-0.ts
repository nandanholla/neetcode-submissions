class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */

    checkInclusion(s1: string, s2: string): boolean {
        if (s2.length < s1.length) return false;

        const s1Arr = Array(26).fill(0);
        for (const char of s1) {
            const i = char.charCodeAt(0) - "a".charCodeAt(0);
            s1Arr[i]++;
        }

        const s2Arr = Array(26).fill(0);
        let right = s1.length - 1;
        let left = 0;

        for (let i = 0; i < s1.length; i++) {
            const char = s2[i].charCodeAt(0) - "a".charCodeAt(0);
            s2Arr[char]++;
        }

        const idx = (c: string) => c.charCodeAt(0) - 97;

        while (left <= s2.length - s1.length && right < s2.length) {
            if (s2Arr.join(",") === s1Arr.join(",")) return true;

            s2Arr[idx(s2[left])]--;
            left++;

            right++;
            if (right < s2.length) {
                s2Arr[idx(s2[right])]++;
            }
        }

        return false;
    }
}
