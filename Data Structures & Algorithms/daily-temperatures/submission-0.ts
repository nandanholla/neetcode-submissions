class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        const waiting: number[] = [];

        const result = Array(temperatures.length).fill(0);

        for(let i = 0; i < temperatures.length; i++) {
            const currTemp = temperatures[i];
            while(temperatures[waiting[waiting.length - 1]] < currTemp) {
                const waitingIdx = waiting[waiting.length - 1];
                const days = i - waitingIdx;
                result[waitingIdx] = days;
                waiting.pop();
            };

            waiting.push(i);
        };

        return result;
    }
}
