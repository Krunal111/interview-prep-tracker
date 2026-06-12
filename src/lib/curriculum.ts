export interface CurriculumCategory {
  category: string;
  items: string[];
}

export const curriculum: CurriculumCategory[] = [
  {
    category: "JavaScript",
    items: [
      "Explain Event Loop and Call Stack",
      "Difference between var, let, const",
      "What is closure? Give example",
      "What is lexical scope?",
      "Difference between == and ===",
      "What is hoisting?",
      "Explain Promise, async/await",
      "Promise.all vs Promise.allSettled",
      "Difference between microtask and macrotask",
      "Implement debounce manually",
      "Implement throttle manually",
      "Write custom map/filter/reduce",
      "Deep clone object",
      "What is currying?",
      "Memoization example",
    ],
  },
  {
    category: "React.js",
    items: [
      "What is Virtual DOM?",
      "How React reconciliation works?",
      "Why component re-renders?",
      "Difference between state and props",
      "Controlled vs uncontrolled component",
      "Explain useEffect lifecycle",
      "useMemo vs useCallback",
      "How to optimize performance?",
      "How to prevent unnecessary re-renders?",
      "How to handle large list rendering?",
    ],
  },
  {
    category: "Next.js",
    items: [
      "Difference between SSR, CSR and SSG",
      "Why Next.js over React?",
      "How routing works in Next.js",
      "How to improve SEO in Next.js",
      "How hydration works?",
      "API routes in Next.js",
    ],
  },
  {
    category: "Vue.js",
    items: [
      "Vue lifecycle hooks",
      "computed vs watch",
      "Vue reactivity system",
      "Props and emits",
      "Vuex / Pinia basics",
    ],
  },
  {
    category: "HTML/CSS",
    items: [
      "Flexbox vs Grid",
      "Position absolute vs relative",
      "z-index explanation",
      "Semantic HTML",
      "Responsive Design",
      "Accessibility (WCAG)",
    ],
  },
  {
    category: "Frontend System Design",
    items: [
      "How to design dashboard architecture?",
      "How to handle large datasets?",
      "How to structure reusable components?",
      "How to manage API calls?",
      "How to optimize frontend performance?",
    ],
  },
  {
    category: "API & Performance",
    items: [
      "REST API integration",
      "Error handling",
      "Caching strategy",
      "Retry mechanism",
      "Pagination vs Infinite Scroll",
      "Debouncing API calls",
    ],
  },
  {
    category: "Git & Collaboration",
    items: [
      "git rebase vs merge",
      "How to resolve merge conflicts?",
      "PR review process",
      "Agile/Scrum experience",
    ],
  },
  {
    category: "AI-Oriented Frontend Questions",
    items: [
      "How would you integrate ChatGPT API?",
      "How to stream AI responses?",
      "How to show typing effect in AI chat?",
      "How to manage long responses?",
      "What is prompt engineering?",
      "What is token limit?",
      "Difference between OpenAI and Claude",
      "How to manage conversation history?",
    ],
  },
  {
    category: "Project-Based Questions",
    items: [
      "Biggest challenge in dashboard projects?",
      "How did you optimize performance?",
      "How handled API failures?",
      "Why Vue instead of React?",
      "Why Next.js for banking project?",
      "How to handle role-based access?",
    ],
  },
];

export type CheckedState = Record<string, boolean>;

export function buildItemKey(category: string, item: string): string {
  return `${category}::${item}`;
}

export function getTotalItems(): number {
  return curriculum.reduce((sum, cat) => sum + cat.items.length, 0);
}

export function getCheckedCount(checked: CheckedState): number {
  return Object.values(checked).filter(Boolean).length;
}
