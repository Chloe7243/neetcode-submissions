class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsetsWithDup(nums) {
        const output = [[]]
        nums.sort()

        let max = 0
        for (let i  = 0; i < nums.length; i++){
            const start = i > 0 && nums[i] === nums[i - 1] ? max : 0;
             max = output.length
            for (let j = start; j < max; j++){
                output.push([...output[j], nums[i]])
            }

        }
        return output
    }
}
