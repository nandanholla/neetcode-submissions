class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        if (!prices.length) return 0;
        let profit = 0;

        let left = 0;
        let right = 1;

        while (left < right && right < prices.length) {
            if (prices[left] < prices[right]) {
                profit = Math.max(profit, prices[right] - prices[left]);
                right++;
            } else {
                left = right;
                right++;
            }
        }

        return profit;
    }
}
