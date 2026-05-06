class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        //we check if 2 string are same size or not
        if(s.length !== t.length){return false} 

        //split string 's' into array then sort then join back array 
        let sortedS = s.split("").sort().join("")

        //split string 't' into array then sort then join back array 
        let sortedT = t.split("").sort().join("")

        //check if both are equal or not 
        return sortedS === sortedT
    }
}
/**
 * we check the length of the both strings 
 * then we sort the string and check if they are equal to each other or not
 */
