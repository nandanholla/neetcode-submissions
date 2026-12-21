class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        if(s.length % 2 !== 0) return false;

        const stack: string[] = [];
        const pairs: Record<string, string> = {
            "{": "}",
            "(": ")",
            "[": "]",
        };

        for(const ch of s) {
            if(pairs[ch]) {
                stack.push(pairs[ch]);
            } else if (stack.pop() !== ch) {
                return false;
            }
        };

        return stack.length === 0; 
    }
}
