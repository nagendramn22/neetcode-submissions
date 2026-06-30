class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {

        let res = {} // creating an object
        for(let str of strs){//Looping through the strings in an array
           let count = new Array(26).fill(0)//creating an array of size 26 with initial values as zero
            for(let ch of str){//looping through the individual characters in string
                count[ch.charCodeAt(0)- "a".charCodeAt(0)] += 1 //Substracting their ascii value with ascii value of a and incrementing by 1 bca arrays are always 0 indexed since we have created array of size 26 need to add by 1

            }

            let keys = count.join(",") //Converting array into string for making key-value pair inside an object

            if( !res[keys]){ //check if that key exist or not in object
                res[keys]= [] //if no then assign value for that key an empty array
                
            }
            res[keys].push(str)//if it exist then push the string obtained to the value of that key
        }
        return Object.values(res)//finally return the object values
    
    }
    
}
