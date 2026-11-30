class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        nums.sort()
        return nums[0]
    }
}
