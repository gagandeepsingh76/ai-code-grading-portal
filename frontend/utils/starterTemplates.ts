export interface LanguageTemplate {
  javascript: string;
  python: string;
  cpp: string;
  java: string;
}

export const starterTemplates: Record<string, LanguageTemplate> = {
  'palindrome-check': {
    javascript: `function isPalindrome(str) {
  const reversed = str.split('').reverse().join('');
  return str === reversed;
}

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim();
console.log(isPalindrome(input) ? 'true' : 'false');
`,
    python: `import sys

def is_palindrome(s):
    return s == s[::-1]

if __name__ == '__main__':
    input_str = sys.stdin.read().strip()
    print('true' if is_palindrome(input_str) else 'false')
`,
    cpp: `#include <iostream>
#include <string>
#include <algorithm>

using namespace std;

bool isPalindrome(string str) {
    string rev = str;
    reverse(rev.begin(), rev.end());
    return str == rev;
}

int main() {
    string input;
    if (cin >> input) {
        cout << (isPalindrome(input) ? "true" : "false") << endl;
    }
    return 0;
}
`,
    java: `import java.util.Scanner;

public class Main {
    public static boolean isPalindrome(String str) {
        String reversed = new StringBuilder(str).reverse().toString();
        return str.equals(reversed);
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        if (scanner.hasNextLine()) {
            String input = scanner.nextLine().trim();
            System.out.println(isPalindrome(input) ? "true" : "false");
        }
    }
}
`,
  },
  'fibonacci-number': {
    javascript: `function fibonacci(n) {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    let temp = a + b;
    a = b;
    b = temp;
  }
  return b;
}

const fs = require('fs');
const input = parseInt(fs.readFileSync(0, 'utf-8').trim(), 10);
console.log(fibonacci(input));
`,
    python: `import sys

def fibonacci(n):
    if n <= 0:
        return 0
    if n == 1:
        return 1
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b

if __name__ == '__main__':
    line = sys.stdin.read().strip()
    if line:
        n = int(line)
        print(fibonacci(n))
`,
    cpp: `#include <iostream>

using namespace std;

int fibonacci(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    int a = 0, b = 1;
    for (int i = 2; i <= n; i++) {
        int temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}

int main() {
    int n;
    if (cin >> n) {
        cout << fibonacci(n) << endl;
    }
    return 0;
}
`,
    java: `import java.util.Scanner;

public class Main {
    public static int fibonacci(int n) {
        if (n <= 0) return 0;
        if (n == 1) return 1;
        int a = 0, b = 1;
        for (int i = 2; i <= n; i++) {
            int temp = a + b;
            a = b;
            b = temp;
        }
        return b;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        if (scanner.hasNextInt()) {
            int n = scanner.nextInt();
            System.out.println(fibonacci(n));
        }
    }
}
`,
  },
  'two-sum': {
    javascript: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return \`\${map.get(complement)},\${i}\`;
    }
    map.set(nums[i], i);
  }
  return '';
}

const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\\n');
if (lines.length >= 2) {
  const nums = lines[0].split(',').map(Number);
  const target = Number(lines[1]);
  console.log(twoSum(nums, target));
}
`,
    python: `import sys

def two_sum(nums, target):
    num_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in num_map:
            return f"{num_map[complement]},{i}"
        num_map[num] = i
    return ""

if __name__ == '__main__':
    lines = sys.stdin.read().strip().split('\\n')
    if len(lines) >= 2:
        nums = [int(x) for x in lines[0].split(',')]
        target = int(lines[1])
        print(two_sum(nums, target))
`,
    cpp: `#include <iostream>
#include <vector>
#include <string>
#include <sstream>
#include <unordered_map>

using namespace std;

int main() {
    string line1, line2;
    if (getline(cin, line1) && getline(cin, line2)) {
        vector<int> nums;
        stringstream ss(line1);
        string temp;
        while (getline(ss, temp, ',')) {
            if (!temp.empty()) nums.push_back(stoi(temp));
        }
        int target = stoi(line2);

        unordered_map<int, int> mp;
        for (int i = 0; i < nums.size(); i++) {
            int comp = target - nums[i];
            if (mp.count(comp)) {
                cout << mp[comp] << "," << i << endl;
                return 0;
            }
            mp[nums[i]] = i;
        }
    }
    return 0;
}
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        if (scanner.hasNextLine()) {
            String line1 = scanner.nextLine().trim();
            if (scanner.hasNextLine()) {
                String line2 = scanner.nextLine().trim();
                String[] parts = line1.split(",");
                int[] nums = new int[parts.length];
                for (int i = 0; i < parts.length; i++) {
                    nums[i] = Integer.parseInt(parts[i].trim());
                }
                int target = Integer.parseInt(line2);

                Map<Integer, Integer> map = new HashMap<>();
                for (int i = 0; i < nums.length; i++) {
                    int complement = target - nums[i];
                    if (map.containsKey(complement)) {
                        System.out.println(map.get(complement) + "," + i);
                        return;
                    }
                    map.put(nums[i], i);
                }
            }
        }
    }
}
`,
  },
  'reverse-string': {
    javascript: `function reverseString(str) {
  return str.split('').reverse().join('');
}

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim();
console.log(reverseString(input));
`,
    python: `import sys

if __name__ == '__main__':
    s = sys.stdin.read().strip()
    print(s[::-1])
`,
    cpp: `#include <iostream>
#include <string>
#include <algorithm>

using namespace std;

int main() {
    string s;
    if (cin >> s) {
        reverse(s.begin(), s.end());
        cout << s << endl;
    }
    return 0;
}
`,
    java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        if (scanner.hasNextLine()) {
            String s = scanner.nextLine().trim();
            System.out.println(new StringBuilder(s).reverse().toString());
        }
    }
}
`,
  },
  'valid-parentheses': {
    javascript: `function isValidParentheses(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };
  for (let char of s) {
    if (['(', '{', '['].includes(char)) {
      stack.push(char);
    } else if (stack.pop() !== map[char]) {
      return false;
    }
  }
  return stack.length === 0;
}

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim();
console.log(isValidParentheses(input) ? 'true' : 'false');
`,
    python: `import sys

def is_valid(s):
    stack = []
    mapping = {')': '(', '}': '{', ']': '['}
    for char in s:
        if char in mapping.values():
            stack.append(char)
        elif char in mapping:
            if not stack or stack.pop() != mapping[char]:
                return False
    return len(stack) == 0

if __name__ == '__main__':
    s = sys.stdin.read().strip()
    print('true' if is_valid(s) else 'false')
`,
    cpp: `#include <iostream>
#include <string>
#include <stack>
#include <unordered_map>

using namespace std;

bool isValid(string s) {
    stack<char> st;
    unordered_map<char, char> mp = {{')', '('}, {'}', '{'}, {']', '['}};
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') {
            st.push(c);
        } else if (mp.count(c)) {
            if (st.empty() || st.top() != mp[c]) return false;
            st.pop();
        }
    }
    return st.empty();
}

int main() {
    string s;
    if (cin >> s) {
        cout << (isValid(s) ? "true" : "false") << endl;
    }
    return 0;
}
`,
    java: `import java.util.*;

public class Main {
    public static boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        Map<Character, Character> map = new HashMap<>();
        map.put(')', '(');
        map.put('}', '{');
        map.put(']', '[');

        for (char c : s.toCharArray()) {
            if (map.containsValue(c)) {
                stack.push(c);
            } else if (map.containsKey(c)) {
                if (stack.isEmpty() || stack.pop() != map.get(c)) return false;
            }
        }
        return stack.isEmpty();
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        if (scanner.hasNextLine()) {
            String s = scanner.nextLine().trim();
            System.out.println(isValid(s) ? "true" : "false");
        }
    }
}
`,
  },
  'find-maximum-in-array': {
    javascript: `function findMax(nums) {
  return Math.max(...nums);
}

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim();
const nums = input.split(',').map(Number);
console.log(findMax(nums));
`,
    python: `import sys

if __name__ == '__main__':
    s = sys.stdin.read().strip()
    if s:
        nums = [int(x) for x in s.split(',')]
        print(max(nums))
`,
    cpp: `#include <iostream>
#include <string>
#include <sstream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    string input;
    if (cin >> input) {
        stringstream ss(input);
        string temp;
        vector<int> nums;
        while (getline(ss, temp, ',')) {
            if (!temp.empty()) nums.push_back(stoi(temp));
        }
        if (!nums.empty()) {
            cout << *max_element(nums.begin(), nums.end()) << endl;
        }
    }
    return 0;
}
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        if (scanner.hasNextLine()) {
            String[] parts = scanner.nextLine().trim().split(",");
            int max = Integer.MIN_VALUE;
            for (String p : parts) {
                int num = Integer.parseInt(p.trim());
                if (num > max) max = num;
            }
            System.out.println(max);
        }
    }
}
`,
  },
  'binary-search': {
    javascript: `function binarySearch(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\\n');
if (lines.length >= 2) {
  const nums = lines[0].split(',').map(Number);
  const target = Number(lines[1]);
  console.log(binarySearch(nums, target));
}
`,
    python: `import sys

def binary_search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

if __name__ == '__main__':
    lines = sys.stdin.read().strip().split('\\n')
    if len(lines) >= 2:
        nums = [int(x) for x in lines[0].split(',')]
        target = int(lines[1])
        print(binary_search(nums, target))
`,
    cpp: `#include <iostream>
#include <vector>
#include <string>
#include <sstream>

using namespace std;

int binarySearch(const vector<int>& nums, int target) {
    int left = 0, right = nums.size() - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

int main() {
    string line1, line2;
    if (getline(cin, line1) && getline(cin, line2)) {
        stringstream ss(line1);
        string temp;
        vector<int> nums;
        while (getline(ss, temp, ',')) {
            if (!temp.empty()) nums.push_back(stoi(temp));
        }
        int target = stoi(line2);
        cout << binarySearch(nums, target) << endl;
    }
    return 0;
}
`,
    java: `import java.util.*;

public class Main {
    public static int binarySearch(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        if (scanner.hasNextLine()) {
            String line1 = scanner.nextLine().trim();
            if (scanner.hasNextLine()) {
                String line2 = scanner.nextLine().trim();
                String[] parts = line1.split(",");
                int[] nums = new int[parts.length];
                for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i].trim());
                int target = Integer.parseInt(line2);
                System.out.println(binarySearch(nums, target));
            }
        }
    }
}
`,
  },
  'anagram-check': {
    javascript: `function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  return s.split('').sort().join('') === t.split('').sort().join('');
}

const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\\n');
if (lines.length >= 2) {
  console.log(isAnagram(lines[0].trim(), lines[1].trim()) ? 'true' : 'false');
}
`,
    python: `import sys

if __name__ == '__main__':
    lines = sys.stdin.read().strip().split('\\n')
    if len(lines) >= 2:
        s1 = sorted(lines[0].strip())
        s2 = sorted(lines[1].strip())
        print('true' if s1 == s2 else 'false')
`,
    cpp: `#include <iostream>
#include <string>
#include <algorithm>

using namespace std;

int main() {
    string s1, s2;
    if (cin >> s1 >> s2) {
        sort(s1.begin(), s1.end());
        sort(s2.begin(), s2.end());
        cout << (s1 == s2 ? "true" : "false") << endl;
    }
    return 0;
}
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        if (scanner.hasNextLine()) {
            String s1 = scanner.nextLine().trim();
            if (scanner.hasNextLine()) {
                String s2 = scanner.nextLine().trim();
                char[] c1 = s1.toCharArray();
                char[] c2 = s2.toCharArray();
                Arrays.sort(c1);
                Arrays.sort(c2);
                System.out.println(Arrays.equals(c1, c2) ? "true" : "false");
            }
        }
    }
}
`,
  },
  'remove-duplicates': {
    javascript: `function removeDuplicates(nums) {
  if (nums.length === 0) return 0;
  let i = 0;
  for (let j = 1; j < nums.length; j++) {
    if (nums[j] !== nums[i]) {
      i++;
      nums[i] = nums[j];
    }
  }
  return i + 1;
}

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim();
const nums = input.split(',').map(Number);
console.log(removeDuplicates(nums));
`,
    python: `import sys

def remove_duplicates(nums):
    if not nums:
        return 0
    i = 0
    for j in range(1, len(nums)):
        if nums[j] != nums[i]:
            i += 1
            nums[i] = nums[j]
    return i + 1

if __name__ == '__main__':
    s = sys.stdin.read().strip()
    if s:
        nums = [int(x) for x in s.split(',')]
        print(remove_duplicates(nums))
`,
    cpp: `#include <iostream>
#include <vector>
#include <string>
#include <sstream>

using namespace std;

int main() {
    string input;
    if (cin >> input) {
        stringstream ss(input);
        string temp;
        vector<int> nums;
        while (getline(ss, temp, ',')) {
            if (!temp.empty()) nums.push_back(stoi(temp));
        }
        if (nums.empty()) { cout << 0 << endl; return 0; }
        int i = 0;
        for (int j = 1; j < nums.size(); j++) {
            if (nums[j] != nums[i]) {
                i++;
                nums[i] = nums[j];
            }
        }
        cout << i + 1 << endl;
    }
    return 0;
}
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        if (scanner.hasNextLine()) {
            String[] parts = scanner.nextLine().trim().split(",");
            if (parts.length == 0 || parts[0].isEmpty()) { System.out.println(0); return; }
            int[] nums = new int[parts.length];
            for (int k = 0; k < parts.length; k++) nums[k] = Integer.parseInt(parts[k].trim());

            int i = 0;
            for (int j = 1; j < nums.length; j++) {
                if (nums[j] != nums[i]) {
                    i++;
                    nums[i] = nums[j];
                }
            }
            System.out.println(i + 1);
        }
    }
}
`,
  },
  'maximum-subarray': {
    javascript: `function maxSubArray(nums) {
  let maxSum = nums[0];
  let currentSum = nums[0];
  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }
  return maxSum;
}

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim();
const nums = input.split(',').map(Number);
console.log(maxSubArray(nums));
`,
    python: `import sys

def max_sub_array(nums):
    max_sum = current_sum = nums[0]
    for num in nums[1:]:
        current_sum = max(num, current_sum + num)
        max_sum = max(max_sum, current_sum)
    return max_sum

if __name__ == '__main__':
    s = sys.stdin.read().strip()
    if s:
        nums = [int(x) for x in s.split(',')]
        print(max_sub_array(nums))
`,
    cpp: `#include <iostream>
#include <vector>
#include <string>
#include <sstream>
#include <algorithm>

using namespace std;

int main() {
    string input;
    if (cin >> input) {
        stringstream ss(input);
        string temp;
        vector<int> nums;
        while (getline(ss, temp, ',')) {
            if (!temp.empty()) nums.push_back(stoi(temp));
        }
        if (!nums.empty()) {
            int maxSum = nums[0], currentSum = nums[0];
            for (size_t i = 1; i < nums.size(); i++) {
                currentSum = max(nums[i], currentSum + nums[i]);
                maxSum = max(maxSum, currentSum);
            }
            cout << maxSum << endl;
        }
    }
    return 0;
}
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        if (scanner.hasNextLine()) {
            String[] parts = scanner.nextLine().trim().split(",");
            int[] nums = new int[parts.length];
            for (int k = 0; k < parts.length; k++) nums[k] = Integer.parseInt(parts[k].trim());

            int maxSum = nums[0], currentSum = nums[0];
            for (int i = 1; i < nums.length; i++) {
                currentSum = Math.max(nums[i], currentSum + nums[i]);
                maxSum = Math.max(maxSum, currentSum);
            }
            System.out.println(maxSum);
        }
    }
}
`,
  },
  'prime-number-check': {
    javascript: `function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

const fs = require('fs');
const n = parseInt(fs.readFileSync(0, 'utf-8').trim(), 10);
console.log(isPrime(n) ? 'true' : 'false');
`,
    python: `import sys, math

def is_prime(n):
    if n <= 1:
        return False
    for i in range(2, int(math.isqrt(n)) + 1):
        if n % i == 0:
            return False
    return True

if __name__ == '__main__':
    s = sys.stdin.read().strip()
    if s:
        print('true' if is_prime(int(s)) else 'false')
`,
    cpp: `#include <iostream>
#include <cmath>

using namespace std;

bool isPrime(int n) {
    if (n <= 1) return false;
    for (int i = 2; i <= sqrt(n); i++) {
        if (n % i == 0) return false;
    }
    return true;
}

int main() {
    int n;
    if (cin >> n) {
        cout << (isPrime(n) ? "true" : "false") << endl;
    }
    return 0;
}
`,
    java: `import java.util.Scanner;

public class Main {
    public static boolean isPrime(int n) {
        if (n <= 1) return false;
        for (int i = 2; i <= Math.sqrt(n); i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        if (scanner.hasNextInt()) {
            int n = scanner.nextInt();
            System.out.println(isPrime(n) ? "true" : "false");
        }
    }
}
`,
  },
  'merge-sorted-arrays': {
    javascript: `function mergeSortedArrays(arr1, arr2) {
  const merged = [];
  let i = 0, j = 0;
  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) {
      merged.push(arr1[i++]);
    } else {
      merged.push(arr2[j++]);
    }
  }
  while (i < arr1.length) merged.push(arr1[i++]);
  while (j < arr2.length) merged.push(arr2[j++]);
  return merged.join(',');
}

const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\\n');
if (lines.length >= 2) {
  const arr1 = lines[0].trim() ? lines[0].split(',').map(Number) : [];
  const arr2 = lines[1].trim() ? lines[1].split(',').map(Number) : [];
  console.log(mergeSortedArrays(arr1, arr2));
}
`,
    python: `import sys

def merge_sorted(a, b):
    merged = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] < b[j]:
            merged.append(str(a[i]))
            i += 1
        else:
            merged.append(str(b[j]))
            j += 1
    while i < len(a):
        merged.append(str(a[i]))
        i += 1
    while j < len(b):
        merged.append(str(b[j]))
        j += 1
    return ','.join(merged)

if __name__ == '__main__':
    lines = sys.stdin.read().strip().split('\\n')
    if len(lines) >= 2:
        a = [int(x) for x in lines[0].strip().split(',')] if lines[0].strip() else []
        b = [int(x) for x in lines[1].strip().split(',')] if lines[1].strip() else []
        print(merge_sorted(a, b))
`,
    cpp: `#include <iostream>
#include <vector>
#include <string>
#include <sstream>

using namespace std;

int main() {
    string line1, line2;
    if (getline(cin, line1) && getline(cin, line2)) {
        vector<int> a, b;
        stringstream ss1(line1), ss2(line2);
        string temp;
        while (getline(ss1, temp, ',')) if (!temp.empty()) a.push_back(stoi(temp));
        while (getline(ss2, temp, ',')) if (!temp.empty()) b.push_back(stoi(temp));

        vector<int> merged;
        size_t i = 0, j = 0;
        while (i < a.size() && j < b.size()) {
            if (a[i] < b[j]) merged.push_back(a[i++]);
            else merged.push_back(b[j++]);
        }
        while (i < a.size()) merged.push_back(a[i++]);
        while (j < b.size()) merged.push_back(b[j++]);

        for (size_t k = 0; k < merged.size(); k++) {
            cout << merged[k] << (k + 1 == merged.size() ? "" : ",");
        }
        cout << endl;
    }
    return 0;
}
`,
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        if (scanner.hasNextLine()) {
            String line1 = scanner.nextLine().trim();
            if (scanner.hasNextLine()) {
                String line2 = scanner.nextLine().trim();
                List<Integer> a = new ArrayList<>();
                List<Integer> b = new ArrayList<>();
                if (!line1.isEmpty()) for (String s : line1.split(",")) a.add(Integer.parseInt(s.trim()));
                if (!line2.isEmpty()) for (String s : line2.split(",")) b.add(Integer.parseInt(s.trim()));

                List<Integer> merged = new ArrayList<>();
                int i = 0, j = 0;
                while (i < a.size() && j < b.size()) {
                    if (a.get(i) < b.get(j)) merged.add(a.get(i++));
                    else merged.add(b.get(j++));
                }
                while (i < a.size()) merged.add(a.get(i++));
                while (j < b.size()) merged.add(b.get(j++));

                StringBuilder sb = new StringBuilder();
                for (int k = 0; k < merged.size(); k++) {
                    sb.append(merged.get(k));
                    if (k < merged.size() - 1) sb.append(",");
                }
                System.out.println(sb.toString());
            }
        }
    }
}
`,
  },
};

export function getStarterCode(slug: string, language: string): string {
  const langKey = language.toLowerCase();
  const normalizedLang = langKey === 'py' ? 'python' : langKey === 'js' ? 'javascript' : langKey === 'c++' ? 'cpp' : langKey;
  const problemTemplates = starterTemplates[slug];
  if (problemTemplates && problemTemplates[normalizedLang as keyof LanguageTemplate]) {
    return problemTemplates[normalizedLang as keyof LanguageTemplate];
  }

  // Fallback defaults
  if (normalizedLang === 'python') return `import sys\n\n# Write your Python solution here\n`;
  if (normalizedLang === 'cpp') return `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your C++ solution here\n    return 0;\n}\n`;
  if (normalizedLang === 'c') return `#include <stdio.h>\n\nint main() {\n    // Write your C solution here\n    return 0;\n}\n`;
  if (normalizedLang === 'java') return `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // Write your Java solution here\n    }\n}\n`;
  return `// Write your JavaScript solution here\n`;
}
