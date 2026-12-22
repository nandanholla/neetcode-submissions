class MinStack {
    private stack: [number, number][] = [];

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        let minVal: number;
        if(this.stack.length === 0) {
            minVal = val;
        } else {
            minVal = Math.min(this.stack[this.stack.length - 1][1], val);
        }

        this.stack.push([val, minVal])
    }

    /**
     * @return {void}
     */
    pop(): void {
        this.stack.pop();
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.stack[this.stack.length - 1][0];
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.stack[this.stack.length - 1][1];
    }
}
