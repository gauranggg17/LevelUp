export const PRESET_TOPICS = [
  {
    id: 'dbms-normalization',
    title: 'DBMS Normalization',
    category: 'Computer Science',
    icon: 'Database',
    color: 'from-blue-500 to-indigo-600',
    description: 'Learn 1NF, 2NF, 3NF, and BCNF to eliminate database redundancy and anomaly.',
    estimatedTime: '4 min read',
    xpReward: 250,
    difficulty: 'Intermediate',
    lesson: {
      title: 'Mastering Database Normalization (1NF to BCNF)',
      summary: 'Normalization is the process of organizing relational database schema to reduce data redundancy and improve data integrity.',
      sections: [
        {
          heading: '1. What is Database Normalization?',
          content: 'Normalization divides large tables into smaller, linked tables to avoid Insert, Update, and Delete anomalies. It guarantees data consistency across relational systems.'
        },
        {
          heading: '2. First Normal Form (1NF)',
          content: 'A relation is in 1NF if every attribute contains atomic (indivisible) values only. Each row must be unique with a primary key, and multi-valued attributes (like arrays or comma-separated tags) are disallowed.'
        },
        {
          heading: '3. Second Normal Form (2NF)',
          content: 'A relation is in 2NF if it is in 1NF and all non-key attributes are fully functionally dependent on the primary key. This eliminates Partial Dependencies where a non-prime attribute depends on only part of a composite primary key.'
        },
        {
          heading: '4. Third Normal Form (3NF) & BCNF',
          content: '3NF removes Transitive Dependencies (where A → B and B → C, so A → C). Boyce-Codd Normal Form (BCNF) is a stricter version of 3NF where for every functional dependency X → Y, X must be a super key.'
        }
      ],
      keyTakeaways: [
        '1NF eliminates multi-valued attributes and requires atomic cells.',
        '2NF eliminates partial dependencies on composite keys.',
        '3NF eliminates transitive dependencies (non-key → non-key).',
        'BCNF enforces that the left hand side of every functional dependency is a super key.'
      ]
    },
    quiz: [
      {
        id: 1,
        question: 'Which normal form requires that all values in a column are atomic and indivisible?',
        options: [
          'First Normal Form (1NF)',
          'Second Normal Form (2NF)',
          'Third Normal Form (3NF)',
          'Boyce-Codd Normal Form (BCNF)'
        ],
        correctIndex: 0,
        explanation: '1NF mandates atomic values—each cell must store only a single value, not lists or sets.'
      },
      {
        id: 2,
        question: 'Partial dependency is eliminated in which normal form?',
        options: [
          '1NF',
          '2NF',
          '3NF',
          '4NF'
        ],
        correctIndex: 1,
        explanation: '2NF specifically removes partial dependencies where a non-prime attribute depends on a proper subset of a composite candidate key.'
      },
      {
        id: 3,
        question: 'What is a Transitive Dependency?',
        options: [
          'When a key depends on another key directly',
          'When a non-key attribute depends on another non-key attribute',
          'When all columns depend only on the primary key',
          'When a table has duplicate rows'
        ],
        correctIndex: 1,
        explanation: 'A transitive dependency occurs when functional dependency X → Z holds via X → Y and Y → Z, where Y is a non-key attribute.'
      },
      {
        id: 4,
        question: 'For a relation to be in BCNF, what must be true for every functional dependency X → Y?',
        options: [
          'Y must be a prime attribute',
          'X must be a candidate key / super key',
          'X and Y must both be numbers',
          'The table must contain fewer than 5 columns'
        ],
        correctIndex: 1,
        explanation: 'BCNF requires that for every non-trivial functional dependency X → Y, X is a super key of the table.'
      },
      {
        id: 5,
        question: 'Why do database administrators normalize tables?',
        options: [
          'To increase data redundancy and double check records',
          'To eliminate data anomalies (insert, update, delete) and storage waste',
          'To eliminate the need for SQL queries',
          'To make tables larger and slower'
        ],
        correctIndex: 1,
        explanation: 'Normalization prevents structural anomalies during INSERT, UPDATE, and DELETE operations while minimizing redundant data.'
      }
    ]
  },
  {
    id: 'photosynthesis',
    title: 'Photosynthesis',
    category: 'Biology',
    icon: 'Sun',
    color: 'from-emerald-500 to-green-600',
    description: 'Explore light-dependent reactions, the Calvin Cycle, and plant cellular energy synthesis.',
    estimatedTime: '3 min read',
    xpReward: 250,
    difficulty: 'Beginner',
    lesson: {
      title: 'Understanding Photosynthesis: Light & Dark Reactions',
      summary: 'Photosynthesis is the biochemical process by which green plants transform light energy into chemical energy stored in glucose molecules.',
      sections: [
        {
          heading: '1. The Chemical Formula',
          content: '6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ (Glucose) + 6O₂. Water and carbon dioxide are transformed into oxygen gas and energy-dense sugar.'
        },
        {
          heading: '2. Chloroplasts & Chlorophyll',
          content: 'Photosynthesis occurs inside specialized plant organelles called chloroplasts. Chlorophyll pigment absorbs solar radiation, predominantly in blue and red wavelengths, while reflecting green light.'
        },
        {
          heading: '3. Light-Dependent Reactions',
          content: 'Taking place inside the thylakoid membranes, light energy splits water molecules (photolysis), releasing oxygen gas (O₂) and producing ATP and NADPH energy carriers.'
        },
        {
          heading: '4. Light-Independent Reactions (Calvin Cycle)',
          content: 'Occurring in the fluid stroma, ATP and NADPH generated in the light reactions are used to fix carbon dioxide (CO₂) into 3-carbon sugars (G3P), which combine to form glucose.'
        }
      ],
      keyTakeaways: [
        'Chlorophyll in chloroplasts traps sunlight energy.',
        'Light reactions split H₂O to generate O₂, ATP, and NADPH in thylakoids.',
        'Calvin cycle uses ATP/NADPH to fix CO₂ into glucose in the stroma.',
        'Oxygen released into the atmosphere is derived from water molecules.'
      ]
    },
    quiz: [
      {
        id: 1,
        question: 'Where do the light-dependent reactions of photosynthesis take place within a plant cell?',
        options: [
          'Thylakoid membranes of chloroplasts',
          'Stroma of chloroplasts',
          'Mitochondrial matrix',
          'Cell wall cytoplasm'
        ],
        correctIndex: 0,
        explanation: 'Light-dependent reactions occur in the thylakoid membranes where photosystems and chlorophyll pigments are embedded.'
      },
      {
        id: 2,
        question: 'What is the primary byproduct gas released during photolysis (water splitting)?',
        options: [
          'Carbon Dioxide (CO₂)',
          'Nitrogen (N₂)',
          'Oxygen (O₂)',
          'Methane (CH₄)'
        ],
        correctIndex: 2,
        explanation: 'When water molecules split during light reactions to replenish electrons in Photosystem II, O₂ gas is released.'
      },
      {
        id: 3,
        question: 'Which reaction cycle fixes Carbon Dioxide into glucose without requiring direct sunlight?',
        options: [
          'Krebs Cycle',
          'Calvin Cycle',
          'Glycolysis Pathway',
          'Electron Transport Chain'
        ],
        correctIndex: 1,
        explanation: 'The Calvin Cycle (light-independent reaction) takes place in the stroma and fixes CO₂ using ATP and NADPH.'
      },
      {
        id: 4,
        question: 'Why do most plant leaves appear green to the human eye?',
        options: [
          'Chlorophyll absorbs green light and reflects blue light',
          'Chlorophyll absorbs blue and red wavelengths and reflects green wavelengths',
          'Chloroplasts emit green laser radiation',
          'Water in the leaves reflects the sky'
        ],
        correctIndex: 1,
        explanation: 'Chlorophyll pigments absorb light most effectively in blue and red spectrums, reflecting green wavelengths back to our eyes.'
      },
      {
        id: 5,
        question: 'What two energy storage molecules produced in light reactions power the Calvin Cycle?',
        options: [
          'DNA and RNA',
          'ATP and NADPH',
          'Glucose and Fructose',
          'Lactic Acid and Pyruvate'
        ],
        correctIndex: 1,
        explanation: 'ATP provides chemical energy while NADPH provides high-energy electrons required to synthesize sugar in the Calvin Cycle.'
      }
    ]
  },
  {
    id: 'react-hooks',
    title: 'React Hooks',
    category: 'Web Development',
    icon: 'Code',
    color: 'from-cyan-500 to-blue-600',
    description: 'Master useState, useEffect, useRef, and custom hooks in modern React development.',
    estimatedTime: '4 min read',
    xpReward: 250,
    difficulty: 'Intermediate',
    lesson: {
      title: 'Modern React Development with Hooks',
      summary: 'React Hooks allow functional components to manage state, handle side effects, access DOM refs, and reuse non-visual logic without class components.',
      sections: [
        {
          heading: '1. What are React Hooks?',
          content: 'Introduced in React 16.8, Hooks are special JavaScript functions that let you "hook into" React state and lifecycle features from functional components.'
        },
        {
          heading: '2. useState Hook',
          content: 'useState returns a stateful value and a dispatch function to update it. Example: `const [count, setCount] = useState(0);`. Updates trigger component re-renders.'
        },
        {
          heading: '3. useEffect Hook',
          content: 'useEffect lets you perform side effects (fetching data, setting timers, subscriptions). It accepts a callback and a dependency array. If `[]` is provided, it runs only once on mount.'
        },
        {
          heading: '4. Rules of Hooks',
          content: '1. Only call hooks at the top level (not inside loops, conditions, or nested functions). 2. Only call hooks from React function components or custom hooks.'
        }
      ],
      keyTakeaways: [
        'useState manages component local state.',
        'useEffect handles lifecycle events and external side effects.',
        'Dependency array controls when useEffect re-executes.',
        'Hooks must always be called at the top level of a component.'
      ]
    },
    quiz: [
      {
        id: 1,
        question: 'Which hook is used to handle side-effects such as fetching data or subscribing to events?',
        options: [
          'useState',
          'useContext',
          'useEffect',
          'useReducer'
        ],
        correctIndex: 2,
        explanation: 'useEffect serves the purpose of lifecycle methods like componentDidMount, componentDidUpdate, and componentWillUnmount.'
      },
      {
        id: 2,
        question: 'What does passing an empty array `[]` as the second argument to `useEffect` accomplish?',
        options: [
          'It runs the effect on every single re-render',
          'It prevents the effect from ever running',
          'It runs the effect only once after the initial component mount',
          'It causes a infinite loop crash'
        ],
        correctIndex: 2,
        explanation: 'An empty dependency array `[]` indicates no reactive values change, so React executes the effect function only once after the component mounts.'
      },
      {
        id: 3,
        question: 'Which of the following violates the Rules of Hooks?',
        options: [
          'Calling useState at the top level of a component',
          'Calling useEffect inside an `if (isLoggedIn)` conditional block',
          'Calling custom hook `useAuth()` inside a functional component',
          'Creating a hook starting with the prefix `use`'
        ],
        correctIndex: 1,
        explanation: 'Hooks must never be called inside conditional statements (`if`), loops, or nested functions to guarantee consistent execution order.'
      },
      {
        id: 4,
        question: 'How do you preserve a mutable reference across renders without causing a component re-render?',
        options: [
          'useState',
          'useRef',
          'useMemo',
          'useCallback'
        ],
        correctIndex: 1,
        explanation: 'useRef returns a mutable object whose `.current` property persists across re-renders without triggering a re-render when mutated.'
      },
      {
        id: 5,
        question: 'What is the correct way to update state based on previous state in React?',
        options: [
          'setCount(count + 1)',
          'setCount(prevCount => prevCount + 1)',
          'count = count + 1',
          'count.value++'
        ],
        correctIndex: 1,
        explanation: 'Passing a functional updater `prev => prev + 1` ensures you update against the freshest state batch reliably.'
      }
    ]
  },
  {
    id: 'python-basics',
    title: 'Python Core Concepts',
    category: 'Programming',
    icon: 'Terminal',
    color: 'from-amber-500 to-yellow-600',
    description: 'Master list comprehensions, dynamic typing, dictionaries, and Pythonic functions.',
    estimatedTime: '3 min read',
    xpReward: 250,
    difficulty: 'Beginner',
    lesson: {
      title: 'Essential Python Data Structures & Constructs',
      summary: 'Python is a high-level, interpreted programming language known for readability, versatile data structures, and powerful concise syntax.',
      sections: [
        {
          heading: '1. Lists & List Comprehensions',
          content: 'Lists are mutable ordered sequences. List comprehensions provide an elegant syntax to create lists: `squares = [x**2 for x in range(10) if x % 2 == 0]`.'
        },
        {
          heading: '2. Dictionaries & Sets',
          content: 'Dictionaries store key-value pairs with O(1) average lookup time. Sets store unique unordered elements, useful for deduplication.'
        },
        {
          heading: '3. Immutable Tuples',
          content: 'Tuples are immutable sequences enclosed in parentheses `(1, 2)`. Because they cannot be modified after creation, they are hashable and usable as dictionary keys.'
        }
      ],
      keyTakeaways: [
        'List comprehensions simplify list creation and filtering.',
        'Dictionaries provide fast O(1) hash map key-value lookups.',
        'Tuples are immutable; Lists are mutable.',
        'Python uses indentation blocks instead of curly braces `{}`.'
      ]
    },
    quiz: [
      {
        id: 1,
        question: 'What will `[x * 2 for x in range(3)]` evaluate to in Python?',
        options: [
          '[0, 1, 2]',
          '[0, 2, 4]',
          '[2, 4, 6]',
          '[0, 2, 4, 6]'
        ],
        correctIndex: 1,
        explanation: '`range(3)` yields 0, 1, 2. Multiplying each by 2 produces `[0, 2, 4]`.'
      },
      {
        id: 2,
        question: 'Which Python data structure is IMMUTABLE (cannot be changed after creation)?',
        options: [
          'List `[]`',
          'Dictionary `{}`',
          'Tuple `()`',
          'Set `set()`'
        ],
        correctIndex: 2,
        explanation: 'Tuples are immutable sequences. Attempts to modify tuple elements raise a TypeError.'
      },
      {
        id: 3,
        question: 'What is the average time complexity for searching a key in a Python dictionary?',
        options: [
          'O(N)',
          'O(log N)',
          'O(1)',
          'O(N²)'
        ],
        correctIndex: 2,
        explanation: 'Python dictionaries use hash tables under the hood, enabling O(1) average lookup time for keys.'
      },
      {
        id: 4,
        question: 'How do you remove duplicates from a Python list `lst = [1, 2, 2, 3]` efficiently?',
        options: [
          'list(set(lst))',
          'lst.removeDuplicates()',
          'tuple(lst)',
          'lst.unique()'
        ],
        correctIndex: 0,
        explanation: 'Converting a list to a `set()` automatically strips duplicate items because sets only store unique elements.'
      },
      {
        id: 5,
        question: 'What keyword is used to define a function in Python?',
        options: [
          'function',
          'func',
          'def',
          'lambda'
        ],
        correctIndex: 2,
        explanation: 'The `def` keyword declares standard named functions in Python syntax.'
      }
    ]
  }
];
