class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
        const cars = position.map((p, i) => [p, speed[i]]);
        cars.sort((a, b) => b[0] - a[0]);

        const fleets: number[] = [];
        for (let i = 0; i < cars.length; i++) {
            const currCar = cars[i];
            const time = (target - currCar[0]) / currCar[1];

            if (fleets.length === 0 || time > fleets[fleets.length - 1]) {
                fleets.push(time);
            }
        }

        return fleets.length;
    }
}
