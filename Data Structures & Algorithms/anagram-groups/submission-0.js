class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const groups = {}
        for (const word of strs){
            const key = word.split("").sort()
            if (groups[key])
                groups[key].push(word)
            else 
                groups[key] = [word]
        }
        return Object.values(groups)
    }
}
