class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length){return false} 
        let sortedS = s.split("").sort().join("")
        let sortedT = t.split("").sort().join("")
        return sortedS === sortedT
    }
}
/**
 * we check the length of the both strings 
 * then we sort the string and check if they are equal to each other or not
 */
