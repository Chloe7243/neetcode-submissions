class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const pairs =  {}
        for (let i = 0; i < nums.length; i++){
            const n = nums[i]
            const pair = target - n;
            if (pairs[pair] !== undefined)
                return [pairs[pair], i]
            pairs[n] = i
        }
        return []
    }
}
