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

  // Seed Users
  const student = await prisma.user.create({
    data: {
      email: 'student@example.com',
      name: 'Alex Rivera (Student)',
      passwordHash: studentPasswordHash,
      role: 'STUDENT',
    },
  });

  const teacher = await prisma.user.create({
    data: {
      email: 'teacher@example.com',
      name: 'Prof. Sarah Jenkins (Teacher)',
      passwordHash: teacherPasswordHash,
      role: 'TEACHER',
    },
  });

  console.log(`Seeded Users: Student (${student.email}), Teacher (${teacher.email})`);

  // Seed Problem 1: Palindrome Check
  const problem1 = await prisma.problem.create({
    data: {
      title: 'Palindrome Check',
      slug: 'palindrome-check',
      description: `Write a function that determines whether a given string is a palindrome.
A string is a palindrome if it reads the same forward and backward (case-sensitive).

Input Format:
A single line string.

Output Format:
Print \`true\` if palindrome, otherwise \`false\`.`,
      difficulty: 'EASY',
      language: 'javascript',
      starterCode: `function isPalindrome(str) {
  // Write your code here
  const reversed = str.split('').reverse().join('');
  return str === reversed;
}

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim();
console.log(isPalindrome(input) ? 'true' : 'false');
`,
      testCases: {
        create: [
          {
            input: 'racecar',
            expectedOutput: 'true',
            isHidden: false,
          },
          {
            input: 'hello',
            expectedOutput: 'false',
            isHidden: false,
          },
          {
            input: 'kayak',
            expectedOutput: 'true',
            isHidden: true,
          },
          {
            input: '12321',
            expectedOutput: 'true',
            isHidden: true,
          },
        ],
      },
    },
  });

  // Seed Problem 2: Fibonacci Sequence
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
          {
            input: '5',
            expectedOutput: '5',
            isHidden: false,
          },
          {
            input: '0',
            expectedOutput: '0',
            isHidden: false,
          },
          {
            input: '10',
            expectedOutput: '55',
            isHidden: true,
          },
          {
            input: '1',
            expectedOutput: '1',
            isHidden: true,
          },
        ],
      },
    },
  });

  // Seed Problem 3: Two Sum Target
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
          {
            input: '2,7,11,15\n9',
            expectedOutput: '0,1',
            isHidden: false,
          },
          {
            input: '3,2,4\n6',
            expectedOutput: '1,2',
            isHidden: false,
          },
          {
            input: '3,3\n6',
            expectedOutput: '0,1',
            isHidden: true,
          },
        ],
      },
    },
  });

  console.log(`Seeded 3 Problems: ${problem1.title}, ${problem2.title}, ${problem3.title}`);

  // Seed sample doubt & review workflow item
  const sampleDoubt = await prisma.doubt.create({
    data: {
      studentId: student.id,
      problemId: problem1.id,
      title: 'Why does my palindrome code fail on empty or single-character strings?',
      content: 'I noticed that when I test empty string or single letter like "a", I get true, but is that expected behavior for palindrome definitions?',
    },
  });

  await prisma.aIAnswerDraft.create({
    data: {
      doubtId: sampleDoubt.id,
      generatedContent: 'Yes! By mathematical definition, an empty string or a single-character string is symmetrical and reads the same backwards and forwards, so it is considered a valid palindrome.',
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
