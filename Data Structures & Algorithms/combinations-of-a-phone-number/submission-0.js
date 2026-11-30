class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits) {
        if (!digits || digits.length === 0) return [];

        const digitsMap = {
            "2": ["a", "b", "c"],
            "3": ["d", "e", "f"],
            "4": ["g", "h", "i"],
            "5": ["j", "k", "l"],
            "6": ["m", "n", "o"],
            "7": ["p", "q", "r", "s"],
            "8": ["t", "u", "v"],
            "9": ["w", "x", "y", "z"]
        };

        let result = [""]; // start with empty combo

        for (const digit of digits) {
            const next = [];
            for (const combo of result) {
                for (const ch of digitsMap[digit]) {
                    next.push(combo + ch);
                }
            }
            result = next;
        }

        return result;
    }
}
