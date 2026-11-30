class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    generateParenthesis(n) {
        const output = [];

        const isValid = (arr) => {
            const stack = [];
            for (const c of arr) {
                if (c === "(") stack.push(c);
                else {
                    if (stack.length === 0) return false;
                    stack.pop();
                }
            }
            return stack.length === 0;
        };

        /**
         * k is which opening bracket we're moving (n - 1 is the last one).
         * Slide it right one step at a time, and at every stop,
         * let the brackets before it try all their positions.
         */
        const makeParenthesis = (arr, k) => {
            if (k < 0) {
                if (isValid(arr)) output.push(arr.join(""));
                return;
            }

            const curr = [...arr];
            let pos = k;
            while (true) {
                makeParenthesis(curr, k - 1);
                if (curr[pos + 1] !== ")") break;
                [curr[pos], curr[pos + 1]] = [curr[pos + 1], curr[pos]];
                pos++;
            }
        };

        const string = ("(".repeat(n) + ")".repeat(n)).split("");
        makeParenthesis(string, n - 1);
        return output;
    }
}