class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        const n = nums.length
        const ans = new Array(2 * n)
        
        for (let i = 0; i < n; i++){
            ans[i] = nums[i]
            ans[i + n] = nums[i]
        }
        return ans;
    }

    
}
/**
 * make a dupelicate array temp and add all items in it
 * we check for base case if nums has any values in it or not
 * else we add nums items to ans and then add temps items to ans 
 * return ans 
 */