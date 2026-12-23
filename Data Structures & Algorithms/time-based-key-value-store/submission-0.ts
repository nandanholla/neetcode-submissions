class TimeMap {
    private keyValueStore: Map<string, { value: string; timestamp: number }[]> = new Map();

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key: string, value: string, timestamp: number): void {
        if (!this.keyValueStore.get(key)) {
            this.keyValueStore.set(key, [{ value, timestamp }]);
        } else {
            this.keyValueStore.get(key).push({ value, timestamp });
        }
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key: string, timestamp: number): string {
        const arr = this.keyValueStore.get(key);
        if (!arr) return "";

        let left = 0;
        let right = arr.length - 1;
        let best = -1;

        while (left <= right) {
            const mid = Math.floor((right + left) / 2);
            const midTimestamp = arr[mid].timestamp;

            if (midTimestamp === timestamp) return arr[mid].value;
            else if (midTimestamp > timestamp) {
                right = mid - 1;
            } else {
                left = mid + 1;
                best = mid;
            }
        }

        return best === -1 ? "" : arr[best].value;
    }
}
