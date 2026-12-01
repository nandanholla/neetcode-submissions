class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let left = 0;
        let right = s.length - 1;
        const isAlNum = (ch: string): boolean => /[a-z0-9]/i.test(ch);

        while (left < right) {
            if(!isAlNum(s[left])) { left++; continue }
            if(!isAlNum(s[right])) { right--; continue }

            if(s[left].toLowerCase() !== s[right].toLowerCase()) return false;

            left++;
            right--;

        }

        return true;
    }
}
