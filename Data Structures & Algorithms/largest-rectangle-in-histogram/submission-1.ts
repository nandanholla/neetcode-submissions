class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights: number[]): number {
        const n = heights.length;
        let stack: number[] = [];
        const right = Array(n).fill(n);

        for (let i = 0; i < n; i++) {
            while (stack.length > 0 && heights[stack[stack.length - 1]] > heights[i]) {
                const top = stack.pop()!;
                right[top] = i;
            }

            stack.push(i);
        }

        stack = [];
        const left = Array(n).fill(-1);

        for (let j = n - 1; j >= 0; j--) {
            while (stack.length > 0 && heights[stack[stack.length - 1]] > heights[j]) {
                const top = stack.pop()!;
                left[top] = j;
            }
            stack.push(j);
        }

        let maxArea = 0;
        for (let k = 0; k < n; k++) {
            const area = heights[k] * (right[k] - left[k] - 1);
            maxArea = Math.max(maxArea, area);
        }

        return maxArea;
    }
}
