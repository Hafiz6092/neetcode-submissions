class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isSubsequence(s, t) {
        let j = 0;
        // if(s.length === t.length){return true}
        for(let i = 0; i < t.length; i++){
            if(s[j] === t[i]){
                j++
            }
        }
        return j === s.length;
    }
}
/**
 * initilalize temp int 
 * loop through the string
 * check the two strings if t[temp] === s[temp]
 * if 
 */