class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */

    getLastWeight(stones) {
        let l = stones.length;
        if (l === 1)
            return stones[0];


        stones.sort((a, b) => a - b);
        let [h2, h1] = stones.slice(l - 2);
        console.log({ stones, h2, h1 })
        stones.splice(l - 2, 2, h1 - h2)
        return this.getLastWeight(stones)
    }


    lastStoneWeight(stones) {
        return this.getLastWeight(stones)
    }
}
