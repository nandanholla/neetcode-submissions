class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        if (!height.length) return 0;

        let waterTrapped = 0;

        const n = height.length;
        const maxLeft = new Array(n).fill(0);
        maxLeft[0] = height[0];
        for (let i = 1; i <= n - 1; i++) {
            maxLeft[i] = Math.max(maxLeft[i - 1], height[i]);
        }

        const maxRight = new Array(n).fill(0);
        maxRight[n - 1] = height[n - 1];
        for (let i = n - 2; i >= 0; i--) {
            maxRight[i] = Math.max(maxRight[i + 1], height[i]);
        }

        for (let i = 0; i < n; i++) {
            const area = Math.min(maxLeft[i], maxRight[i]) - height[i];
            waterTrapped += area;
        }

        return waterTrapped;
    }
}
