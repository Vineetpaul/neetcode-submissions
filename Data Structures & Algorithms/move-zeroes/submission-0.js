class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    moveZeroes(nums) {
        let left = 0;
    let right=0;
    let temp=0;

    while(right<nums.length){
        if(nums[right]!==0){
            temp=nums[left];
            nums[left]=nums[right];
            nums[right]=temp;
            left++;
            right++;

        }
        else if(nums[right]===0){
            right++;
        }
    }return nums;
    
    

    }
}
