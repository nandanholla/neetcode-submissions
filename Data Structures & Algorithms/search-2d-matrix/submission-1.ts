class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    // searchMatrix(matrix: number[][], target: number): boolean {
    //     let left = 0;
    //     let right = matrix.length - 1;

    //     while(left <= right) {
    //         const mid = Math.floor((left + right) / 2);
    //         const arr = matrix[mid];
    //         if(target < arr[0]) right = mid - 1;
    //         else if (target > arr[arr.length - 1]) left = mid + 1;
    //         else return this.binarySearch(arr, target);
    //     }

    //     return false;
    // }

    // binarySearch(arr: number[], target: number): boolean {
    //     let left = 0;
    //     let right = arr.length - 1;

    //     while (left <= right) {
    //         const mid = Math.floor((left + right) / 2);
    //         if(arr[mid] === target) return true;
    //         else if (arr[mid] > target) right = mid - 1;
    //         else left = mid + 1;
    //     }

    //     return false;
    // }

    searchMatrix(matrix: number[][], target: number): boolean {
        const m = matrix.length;
        const n = matrix[0].length;
        let left = 0;
        let right = m * n - 1;

        while (left <= right) {
            const mid = Math.floor((left + right) / 2);

            const value = matrix[Math.floor(mid / n)][mid % n];
            if (value === target) return true;
            else if (value > target) right = mid - 1;
            else left = mid + 1;
        }

        return false;
    }
}
