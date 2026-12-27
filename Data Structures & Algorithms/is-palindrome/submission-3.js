class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let left = 0;
        s=s.replace(/[^a-zA-Z0-9]/g,'').toLowerCase();
        let right = s.length-1;
        if(s.length===" "){
            return false;
        }

        while(left<right){
            if(s[left]===s[right]){
                left++;
                right--;
            }else{
                return false;
            }
        }return true;
    }
}
