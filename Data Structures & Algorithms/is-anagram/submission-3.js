class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length)
            return false;

       const seen = {}
       for (const c of s){
        seen[c] = (seen[c] || 0) + 1
       }

       for (const c of t){
        if (seen[c] > 0)
            seen[c] -= 1;
        else
            return false
       }
       return true
    }
}
