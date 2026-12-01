class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let left = 0;
        let right = s.length - 1;

        while (left < right) {
            while (left < right && !/[a-z0-9]/.test(s[left].toLowerCase())) {
                left++;
            }

            while (left < right && !/[a-z0-9]/.test(s[right].toLowerCase())) {
                right--;
            }

            if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
            left++;
            right--;


        }

        return true;
    }
}
