import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('--- Starting Database Seeding ---');

  // Clean existing data for reproducible seeds
  await prisma.aIAnswerDraft.deleteMany();
  await prisma.doubt.deleteMany();
  await prisma.aIFeedback.deleteMany();
  await prisma.submissionTestResult.deleteMany();
  await prisma.submission.deleteMany();
  await prisma.testCase.deleteMany();
  await prisma.problem.deleteMany();
  await prisma.user.deleteMany();

  // Create password hashes
  const studentPasswordHash = await bcrypt.hash('student123', 10);
  const teacherPasswordHash = await bcrypt.hash('teacher123', 10);

  // Seed Users with Indian Identities
  const student = await prisma.user.create({
    data: {
      email: 'student@example.com',
      name: 'Gagandeep Singh (Student)',
      passwordHash: studentPasswordHash,
      role: 'STUDENT',
    },
  });

  const teacher = await prisma.user.create({
    data: {
      email: 'teacher@example.com',
      name: 'Dr. Priya Sharma (Teacher)',
      passwordHash: teacherPasswordHash,
      role: 'TEACHER',
    },
  });

  console.log(`Seeded Demo Users: Student (${student.name} - ${student.email}), Teacher (${teacher.name} - ${teacher.email})`);

  // Seed Problem 1: Palindrome Check
  const problem1 = await prisma.problem.create({
    data: {
      title: 'Palindrome Check',
      slug: 'palindrome-check',
      description: `Write a program to determine whether a given string is a palindrome.
A string is a palindrome if it reads the same forward and backward (case-sensitive).

Input Format:
A single line string.

Output Format:
Print \`true\` if palindrome, otherwise \`false\`.`,
      difficulty: 'EASY',
      language: 'javascript',
      starterCode: `function isPalindrome(str) {
  const reversed = str.split('').reverse().join('');
  return str === reversed;
}

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim();
console.log(isPalindrome(input) ? 'true' : 'false');
`,
      testCases: {
        create: [
          { input: 'racecar', expectedOutput: 'true', isHidden: false },
          { input: 'hello', expectedOutput: 'false', isHidden: false },
          { input: 'kayak', expectedOutput: 'true', isHidden: true },
          { input: '12321', expectedOutput: 'true', isHidden: true },
        ],
      },
    },
  });

  // Seed Problem 2: Fibonacci Number
  const problem2 = await prisma.problem.create({
    data: {
      title: 'Fibonacci Number',
      slug: 'fibonacci-number',
      description: `Calculate the n-th Fibonacci number.
The Fibonacci numbers are defined by:
Fib(0) = 0
Fib(1) = 1
Fib(n) = Fib(n-1) + Fib(n-2) for n > 1.

Input Format:
An integer n (0 <= n <= 30).

Output Format:
The n-th Fibonacci number.`,
      difficulty: 'EASY',
      language: 'javascript',
      starterCode: `function fibonacci(n) {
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
      testCases: {
        create: [
          { input: '5', expectedOutput: '5', isHidden: false },
          { input: '0', expectedOutput: '0', isHidden: false },
          { input: '10', expectedOutput: '55', isHidden: true },
          { input: '1', expectedOutput: '1', isHidden: true },
        ],
      },
    },
  });

  // Seed Problem 3: Two Sum
  const problem3 = await prisma.problem.create({
    data: {
      title: 'Two Sum',
      slug: 'two-sum',
      description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

Input Format:
Line 1: Comma-separated integers (e.g. 2,7,11,15)
Line 2: Target integer (e.g. 9)

Output Format:
Print indices separated by a comma (e.g. \`0,1\`).`,
      difficulty: 'MEDIUM',
      language: 'javascript',
      starterCode: `function twoSum(nums, target) {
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
      testCases: {
        create: [
          { input: '2,7,11,15\n9', expectedOutput: '0,1', isHidden: false },
          { input: '3,2,4\n6', expectedOutput: '1,2', isHidden: false },
          { input: '3,3\n6', expectedOutput: '0,1', isHidden: true },
        ],
      },
    },
  });

  // Seed Problem 4: Reverse String
  const problem4 = await prisma.problem.create({
    data: {
      title: 'Reverse String',
      slug: 'reverse-string',
      description: `Write a program that reverses an input string.

Input Format:
A single line string.

Output Format:
The reversed string.`,
      difficulty: 'EASY',
      language: 'javascript',
      starterCode: `function reverseString(str) {
  return str.split('').reverse().join('');
}

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim();
console.log(reverseString(input));
`,
      testCases: {
        create: [
          { input: 'hello', expectedOutput: 'olleh', isHidden: false },
          { input: 'GradedAI', expectedOutput: 'IAdedarG', isHidden: false },
          { input: 'a', expectedOutput: 'a', isHidden: true },
        ],
      },
    },
  });

  // Seed Problem 5: Valid Parentheses
  const problem5 = await prisma.problem.create({
    data: {
      title: 'Valid Parentheses',
      slug: 'valid-parentheses',
      description: `Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.
An input string is valid if open brackets are closed by the same type of brackets in correct order.

Input Format:
A single string of brackets.

Output Format:
Print \`true\` if valid, otherwise \`false\`.`,
      difficulty: 'MEDIUM',
      language: 'javascript',
      starterCode: `function isValidParentheses(s) {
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
      testCases: {
        create: [
          { input: '()', expectedOutput: 'true', isHidden: false },
          { input: '()[]{}', expectedOutput: 'true', isHidden: false },
          { input: '(]', expectedOutput: 'false', isHidden: true },
          { input: '([)]', expectedOutput: 'false', isHidden: true },
        ],
      },
    },
  });

  // Seed Problem 6: Find Maximum in Array
  const problem6 = await prisma.problem.create({
    data: {
      title: 'Find Maximum in Array',
      slug: 'find-maximum-in-array',
      description: `Given a list of comma-separated numbers, find the maximum element.

Input Format:
A single line with comma-separated numbers (e.g. 3,5,1,9,2).

Output Format:
The maximum integer in the array.`,
      difficulty: 'EASY',
      language: 'javascript',
      starterCode: `function findMax(nums) {
  return Math.max(...nums);
}

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim();
const nums = input.split(',').map(Number);
console.log(findMax(nums));
`,
      testCases: {
        create: [
          { input: '3,5,1,9,2', expectedOutput: '9', isHidden: false },
          { input: '-10,-5,-20', expectedOutput: '-5', isHidden: false },
          { input: '42', expectedOutput: '42', isHidden: true },
        ],
      },
    },
  });

  // Seed Problem 7: Binary Search
  const problem7 = await prisma.problem.create({
    data: {
      title: 'Binary Search',
      slug: 'binary-search',
      description: `Given a sorted array of integers \`nums\` and a target value \`target\`, write a function to search for \`target\` in \`nums\`. Return the 0-based index if present, or -1 if not found.

Input Format:
Line 1: Sorted comma-separated integers (e.g. -1,0,3,5,9,12)
Line 2: Target integer (e.g. 9)

Output Format:
The index of target, or -1.`,
      difficulty: 'MEDIUM',
      language: 'javascript',
      starterCode: `function binarySearch(nums, target) {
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
      testCases: {
        create: [
          { input: '-1,0,3,5,9,12\n9', expectedOutput: '4', isHidden: false },
          { input: '-1,0,3,5,9,12\n2', expectedOutput: '-1', isHidden: false },
          { input: '5\n5', expectedOutput: '0', isHidden: true },
        ],
      },
    },
  });

  // Seed Problem 8: Anagram Check
  const problem8 = await prisma.problem.create({
    data: {
      title: 'Anagram Check',
      slug: 'anagram-check',
      description: `Given two strings s and t, return \`true\` if t is an anagram of s, and \`false\` otherwise. An Anagram is a word formed by rearranging the letters of a different word.

Input Format:
Line 1: String s
Line 2: String t

Output Format:
Print \`true\` if anagram, otherwise \`false\`.`,
      difficulty: 'EASY',
      language: 'javascript',
      starterCode: `function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  return s.split('').sort().join('') === t.split('').sort().join('');
}

const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\\n');
if (lines.length >= 2) {
  console.log(isAnagram(lines[0].trim(), lines[1].trim()) ? 'true' : 'false');
}
`,
      testCases: {
        create: [
          { input: 'anagram\nnagaram', expectedOutput: 'true', isHidden: false },
          { input: 'rat\ncar', expectedOutput: 'false', isHidden: false },
          { input: 'listen\nsilent', expectedOutput: 'true', isHidden: true },
        ],
      },
    },
  });

  // Seed Problem 9: Remove Duplicates
  const problem9 = await prisma.problem.create({
    data: {
      title: 'Remove Duplicates from Array',
      slug: 'remove-duplicates',
      description: `Given a sorted array of numbers, remove the duplicates in-place such that each unique element appears only once. Return the number of unique elements.

Input Format:
Comma-separated numbers (e.g. 1,1,2,2,3).

Output Format:
Number of unique elements.`,
      difficulty: 'MEDIUM',
      language: 'javascript',
      starterCode: `function removeDuplicates(nums) {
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
      testCases: {
        create: [
          { input: '1,1,2', expectedOutput: '2', isHidden: false },
          { input: '0,0,1,1,1,2,2,3,3,4', expectedOutput: '5', isHidden: false },
          { input: '7,7,7,7', expectedOutput: '1', isHidden: true },
        ],
      },
    },
  });

  // Seed Problem 10: Maximum Subarray
  const problem10 = await prisma.problem.create({
    data: {
      title: 'Maximum Subarray',
      slug: 'maximum-subarray',
      description: `Given an integer array \`nums\`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum (Kadane's Algorithm).

Input Format:
Comma-separated integers (e.g. -2,1,-3,4,-1,2,1,-5,4).

Output Format:
The maximum subarray sum.`,
      difficulty: 'MEDIUM',
      language: 'javascript',
      starterCode: `function maxSubArray(nums) {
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
      testCases: {
        create: [
          { input: '-2,1,-3,4,-1,2,1,-5,4', expectedOutput: '6', isHidden: false },
          { input: '1', expectedOutput: '1', isHidden: false },
          { input: '5,4,-1,7,8', expectedOutput: '23', isHidden: true },
        ],
      },
    },
  });

  // Seed Problem 11: Prime Number Check
  const problem11 = await prisma.problem.create({
    data: {
      title: 'Prime Number Check',
      slug: 'prime-number-check',
      description: `Write a function that checks if a positive integer n is a prime number.

Input Format:
An integer n.

Output Format:
Print \`true\` if prime, otherwise \`false\`.`,
      difficulty: 'EASY',
      language: 'javascript',
      starterCode: `function isPrime(n) {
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
      testCases: {
        create: [
          { input: '7', expectedOutput: 'true', isHidden: false },
          { input: '4', expectedOutput: 'false', isHidden: false },
          { input: '1', expectedOutput: 'false', isHidden: true },
          { input: '29', expectedOutput: 'true', isHidden: true },
        ],
      },
    },
  });

  // Seed Problem 12: Merge Sorted Arrays
  const problem12 = await prisma.problem.create({
    data: {
      title: 'Merge Two Sorted Arrays',
      slug: 'merge-sorted-arrays',
      description: `Given two sorted integer arrays \`nums1\` and \`nums2\`, merge them into a single sorted array.

Input Format:
Line 1: Comma-separated sorted integers (e.g. 1,3,5)
Line 2: Comma-separated sorted integers (e.g. 2,4,6)

Output Format:
Merged comma-separated sorted integers (e.g. 1,2,3,4,5,6).`,
      difficulty: 'MEDIUM',
      language: 'javascript',
      starterCode: `function mergeSortedArrays(arr1, arr2) {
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
      testCases: {
        create: [
          { input: '1,3,5\n2,4,6', expectedOutput: '1,2,3,4,5,6', isHidden: false },
          { input: '1,2,3\n4,5,6', expectedOutput: '1,2,3,4,5,6', isHidden: false },
          { input: '10\n1,5,20', expectedOutput: '1,5,10,20', isHidden: true },
        ],
      },
    },
  });

  console.log('Seeded 12 Quality Algorithm Problems successfully.');

  // Seed sample student doubt with initial DoubtStatus
  const sampleDoubt = await prisma.doubt.create({
    data: {
      studentId: student.id,
      problemId: problem1.id,
      title: 'Why does my palindrome check return true for single characters?',
      content: 'I noticed that single character strings like "a" return true in my implementation. Is this mathematically correct for palindromes in computer science assessments?',
      status: 'SUBMITTED',
    },
  });

  await prisma.aIAnswerDraft.create({
    data: {
      doubtId: sampleDoubt.id,
      generatedContent: 'Yes, absolutely! By definition, a palindrome reads the same forward and backward. Single character strings (and empty strings) are symmetric, so they are valid palindromes.',
      status: 'PENDING',
    },
  });

  console.log('Seeded sample student doubt and pending AI review item.');
  console.log('--- Seeding Completed Successfully ---');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
