class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsetsWithDup(nums) {
        const tracker = {}
        const output = [[]]
        nums.sort()
        
        for (let i  = 0; i < nums.length; i++){
            const max = output.length
            for (let j = 0; j < max; j++){
                const key = [...output[j], nums[i]].join(",")
                console.log({key})
                if (tracker[key])
                    continue
                output.push([...output[j], nums[i]])
                tracker[key] = 1
            }

        }
        return output
    }
}
