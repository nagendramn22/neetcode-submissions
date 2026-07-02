class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {

        let res={}
        for(let num of nums){
            if(!res[num]){
                res[num] = 0
            }
            res[num] = res[num] + 1;
        }

        return Object.values(res).some(value => value > 1)
        
    }
}
