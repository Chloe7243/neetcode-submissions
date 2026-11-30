class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length)
            return false;
       s =  s.split("").sort()
       t = t.split("").sort()

        console.log(s)

        for (let i = 0; i < s.length; i++){
            if (s[i] !== t[i])
                return false
        }

        return true;
    }
}
