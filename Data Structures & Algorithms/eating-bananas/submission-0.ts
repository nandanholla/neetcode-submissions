class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {
        let left = 1;
        let right = piles.reduce((a, b) => Math.max(a, b));

        let minSpeed = right;

        while (left <= right) {
            const speed = Math.floor((left + right) / 2);

            const hours = piles.reduce((total, pile) => total + Math.ceil(pile / speed), 0);

            if (hours <= h) {
                minSpeed = speed;
                right = speed - 1;
            } else {
                left = speed + 1;
            }
        }

        return minSpeed;
    }
}
