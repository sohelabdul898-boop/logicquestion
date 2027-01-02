// these question was ask in accenture easy level
function palindrome(x) {
  if (x < 0) return false;
  let num = x;
  let reversed = 0;
  while (num > 0) {
    let digit = num % 10;
    reversed = reversed * 10 + digit;
    num = (num - digit) / 10;
  }
  return x === reversed;
}
console.log(palindrome(121));
// output - true

function RomanInteger(s) {
  let RomanMap = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    let current = RomanMap[s[i]];
    let next = RomanMap[s[i + 1]];
    if (next && current < next) {
      total -= current;
    } else {
      total += current;
    }
  }
  return total;
}
console.log(RomanInteger("III"));
// output - 3

function LongestCommonPrefix(strs) {
  if (strs.length === "") return "";
  let prefix = strs[0];
  for (let i = 1; i < strs.length; i++) {
    while (!strs[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (prefix === "") {
        return "";
      }
    }
  }
  return prefix;
}
console.log(LongestCommonPrefix(["Flower", "Flow", "Flight"]));
//output - Fl

function isValid(str) {
  let arr = [];
  let sybol = {
    ")": "(",
    "]": "[",
    "}": "{",
  };
  for (let char of str) {
    if (char === "(" || char === "[" || char === "{") {
      arr.push(char);
    } else {
      let last = arr.pop();
      if (last !== sybol[char]) {
        return false;
      }
    }
  }
  return arr.length === 0;
}
console.log(isValid("{[()]}")); //true
console.log(isValid("{[(])}")); //false

function RemoveDuplicate(nums) {
  if (nums.length === 0) return 0;
  let k = 1;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] !== nums[i - 1]) {
      nums[k] = nums[i];
      k++;
    }
  }

  return k;
}
console.log(RemoveDuplicate([1, 1, 2]));
//output -2

function BuySell(prices) {
  if (prices.length === 0) return 0;
  let minPrice = Infinity;
  let maxPrice = 0;
  for (let i = 0; i < prices.length; i++) {
    if (prices[i] < minPrice) {
      minPrice = prices[i];
    } else {
      let profit = prices[i] - minPrice;
      if (profit > maxPrice) {
        maxPrice = profit;
      }
    }
  }
  return maxPrice;
}
console.log(BuySell([7, 1, 5, 3, 6, 4]));
// output - 5

function validPalindrome(str) {
  let clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  let left = 0;
  let right = clean.length - 1;
  while (left < right) {
    if (clean[left] !== clean[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}
console.log(validPalindrome("A man, a plan, a canal: Panama"));
// output - true

function ReverseString(arr) {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    let temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;
    left++;
    right--;
  }
  return arr;
}
console.log(ReverseString(["h", "e", "l", "l", "o"]));
//output -[ 'o', 'l', 'l', 'e', 'h' ]

// in these we solve the problem we use XOR(^)
function SingleNum(arr) {
  let ans = 0;
  for (let i = 0; i < arr.length; i++) {
    ans = ans ^ arr[i];
  }
  return ans;
}
console.log(SingleNum([4, 1, 2, 2, 1]));

// output -4
function findfirstuniquechar(str) {
  let count = {};
  for (let i = 0; i < str.length; i++) {
    if (count[str[i]]) {
      count[str[i]] += 1;
    } else {
      count[str[i]] = 1;
    }
  }
  for (let j = 0; j < str.length; j++) {
    if (count[str[j]] === 1) {
      return j;
    }
  }
  return -1;
}
console.log(findfirstuniquechar("leetcode"));
//output -0

function MoveZero(arr) {
  let left = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      let temp = arr[left];
      arr[left] = arr[i];
      arr[i] = temp;
      left++;
    }
  }
  return arr;
}
console.log(MoveZero([1, 0, 2, 3, 6, 0, 4, 0]));
//output - [1,2,3,6,0,0,0]

function largestoddNo(str) {
  for (let i = str.length - 1; i >= 0; i--) {
    let digit = Number(str[i]);
    if (digit % 2 !== 0) {
      let cut = str.slice(0, i + 1);
      return cut;
    }
  }
  return "";
}
console.log(largestoddNo("52"));
//output - 5

function happyno(n) {
  function sumofsquare(num) {
    let sum = 0;
    while (num > 0) {
      let digit = num % 10;
      sum += digit * digit;
      num = Math.floor(num / 10);
      return sum;
    }
  }
  let seen = new Set();
  while (n !== 1) {
    if (seen.has(n)) {
      return false;
    }
    seen.add(n);
    n = sumofsquare(n);
  }
  return true;
}
console.log(happyno(19));
// output - true

function pefectno(num) {
  let sum = 0;
  for (let i = 0; i < num; i++) {
    if (num % i === 0) {
      sum = sum + i;
    }
  }
  if (sum === num) {
    return true;
  } else {
    return false;
  }
}
console.log(pefectno(28));
// output - true
function majorityelement(nums) {
  let seen = {};
  for (let num of nums) {
    seen[num] = (seen[num] || 0) + 1;
  }
  for (let num of nums) {
    if (seen[num] > nums.length / 2) {
      return num;
    }
  }
  return null;
}
console.log(majorityelement([3, 2, 3]));
// 3

function fabbonaci(n) {
  let a = 0;
  let b = 1;
  for (let i = 0; i < n; i++) {
    let nxtTerm = a + b;
    a = b;
    b + nxtTerm;
  }
  return a;
}
console.log(fabbonaci(2));
// 1
function FrequencySort(nums) {
  let freq = {};
  for (let i of nums) {
    if (freq[i]) {
      freq[i]++;
    } else {
      freq[i] = 1;
    }
  }
  nums.sort((a,b)=>{
    if(freq[a]===freq[b]){
      return b-a
    }
    return freq[a] - freq[b]
  })
  return nums
}
console.log(FrequencySort([1, 1, 2, 2, 2, 3]));
// output - [ 3, 1, 1, 2, 2, 2 ]
