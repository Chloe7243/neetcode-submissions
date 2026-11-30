class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const results = []
        for (let i = 0; i < nums.length; i++) {
            let curr = nums[i];
            let searchValue = target - curr;
            console.log(curr, searchValue)
            let indexOfSearchValue = nums.indexOf(searchValue, i + 1)
            console.log(indexOfSearchValue)
            if (indexOfSearchValue >= 0) {
                results.push(i, indexOfSearchValue)
            }
        }
        return results
    }
}
