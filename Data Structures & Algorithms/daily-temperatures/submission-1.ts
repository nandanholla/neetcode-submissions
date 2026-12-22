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
            while(waiting.length > 0 && temperatures[waiting[waiting.length - 1]] < currTemp) {
                const waitingIdx = waiting.pop()!;
                const days = i - waitingIdx;
                result[waitingIdx] = days;
            }

            waiting.push(i);
        }

        return result;
    }
}
