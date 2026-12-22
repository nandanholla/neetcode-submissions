class Solution {
    evaluate = (left: number, right: number, operator: string) => {
        switch (operator) {
            case "+":
                return left + right;
            case "-":
                return left - right;
            case "*":
                return left * right;
            case "/":
                return Math.trunc(left / right);
            default:
                return;
        }
    };
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        const stack: number[] = [];

        const operators = new Set(["+", "-", "*", "/"]);

        for (const token of tokens) {
            if (operators.has(token)) {
                const rightOperand = stack.pop()!;
                const leftOperand = stack.pop()!;
                const result = this.evaluate(leftOperand, rightOperand, token);
                stack.push(result);
            } else {
                stack.push(Number(token));
            }
        }

        return stack.pop()!;
    }
}
