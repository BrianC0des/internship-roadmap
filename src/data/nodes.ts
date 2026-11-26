import { RoadmapNodeData } from '../types/roadmap';

export const ROADMAP_NODES: RoadmapNodeData[] = [
  {
    id: 'sec-foundations',
    title: 'Stage 1 · Beginner: Foundations',
    kind: 'section',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Foundations',
    order: 10,
    description: 'Daily developer environment and version control essentials.',
    whyItMatters: 'Both HENNGE and Mercari expect fluency in Linux and team Git workflows.',
    requirementIds: ['hennge-linux', 'mercari-linux', 'mercari-git'],
    resources: [],
  },

  {
    id: 'linux-terminal',
    title: 'Linux & Terminal',
    kind: 'main',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Foundations',
    order: 20,
    level: 'beginner',
    tasks: [
      {
        title: 'Topic 1: Shell Navigation & Directory Inspection',
        guide: 'Learn pwd (print current working directory), cd (change directory), and ls -la (view all files including hidden dotfiles with permissions and timestamps). Practice navigating relative vs absolute paths.',
      },
      {
        title: 'Topic 2: File Reading & Continuous Streaming',
        guide: 'Learn cat (print entire file), less (scroll through large files page-by-page), head -n 20 (inspect header lines), and tail -f (stream live incoming application and server logs in real time).',
      },
      {
        title: 'Topic 3: Standard I/O, Redirection & Pipes',
        guide: 'Master stdin (0), stdout (1), and stderr (2). Use ">" to overwrite, ">>" to append, "|" (pipe) to pass output to another tool, "2>&1" to merge errors, and "tee" to view and save simultaneously.',
      },
      {
        title: 'Topic 4: Fast Text Filtering & Processing',
        guide: 'Learn grep -rn "term" (recursive text search with line numbers), awk \'{print $1}\' (extract specific columns), sed \'s/foo/bar/g\' (stream replacement), and cut/sort/uniq for log aggregation.',
      },
      {
        title: 'Topic 5: File Permissions & Ownership (chmod / chown)',
        guide: 'Understand User, Group, and Others permission bits (rwx). Learn octal representation (755 for executables/directories, 644 for standard files) and chown user:group to fix access errors.',
      },
      {
        title: 'Topic 6: Process Management & Resource Inspection',
        guide: 'Learn ps aux (snapshot of running processes), pgrep (find process PID by name), kill -15 (graceful termination) vs kill -9 (force kill), top/btop (CPU/memory), and backgrounding jobs with "&", ctrl+z, and "fg".',
      },
      {
        title: 'Topic 7: SSH Keys & Remote Management',
        guide: 'Generate modern SSH keys with "ssh-keygen -t ed25519", append public keys to ~/.ssh/authorized_keys on remote hosts, and configure host aliases in ~/.ssh/config for passwordless logins.',
      },
    ],
    description: 'Shell navigation, pipes, permissions (chmod/chown), processes, SSH, and basic Bash scripting.',
    whyItMatters: 'Required core skill for both HENNGE (Linux/Unix) and Mercari (Linux fundamentals).',
    requirementIds: ['hennge-linux', 'mercari-linux'],
    estimatedHours: 12,
    resources: [
      {
        title: 'The Missing Semester of Your CS Education (MIT)',
        url: 'https://missing.csail.mit.edu/',
        type: 'course',
      },
      {
        title: 'Linux Journey',
        url: 'https://linuxjourney.com/',
        type: 'docs',
      },
      {
        title: 'Introduction to Linux – Full Course (freeCodeCamp)',
        url: 'https://www.youtube.com/watch?v=sWbUDq4S6Y8',
        type: 'video',
      },
      {
        title: 'Command Line Challenge',
        url: 'https://cmdchallenge.com/',
        type: 'practice',
      },
      {
        title: 'OverTheWire: Bandit Wargame',
        url: 'https://overthewire.org/wargames/bandit/',
        type: 'practice',
      },
      {
        title: 'SadServers (Linux Troubleshooting)',
        url: 'https://sadservers.com/',
        type: 'practice',
      },
    ],
    projects: [
      {
        title: 'Project 1: Write a Server Health Check Script (sys-audit.sh)',
        guide: 'A Bash script is a text file of terminal commands that runs automatically. Create sys-audit.sh that runs "df -h" (checks free disk space), "free -h" (checks RAM), and "ss -tuln" (lists apps listening on network ports). Make it print a warning and exit with code 1 if disk usage is over 90%.',
      },
      {
        title: 'Project 2: Set Up SSH Keys & Log Into Another Machine',
        guide: 'SSH lets you securely control another Linux computer over the network without typing a password every time. Run "ssh-keygen -t ed25519" to create a key pair, add the public key to a local VM or GitHub, and save a shortcut in ~/.ssh/config.',
      },
      {
        title: 'Practice: Fix 5 Broken Linux Servers on SadServers',
        guide: 'SadServers gives you a real broken Linux terminal and a goal (like "make the website load again"). Solve 5 beginner scenarios by reading log files in /var/log, fixing file permissions with chmod, or restarting stopped services.',
      },
      {
        title: 'Project 3: Inspect a Live API Using Only the Terminal',
        guide: 'Use "curl -v https://api.github.com/zen" to see the raw HTTP headers and response, and pipe JSON output into "jq" to filter fields. This is how backend engineers debug APIs without opening a browser.',
      },
    ],
  },

  {
    id: 'linux-networking',
    title: 'curl, DNS & HTTP Debugging',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Foundations',
    parentId: 'linux-terminal',
    side: 'left',
    order: 1,
    description: 'Inspecting ports, DNS resolution (dig), and HTTP requests from the terminal.',
    whyItMatters: 'Speeds up debugging APIs and container networking.',
    requirementIds: ['hennge-linux', 'mercari-linux'],
    estimatedHours: 4,
    resources: [
      {
        title: 'Everything curl',
        url: 'https://everything.curl.dev/',
        type: 'docs',
      },
      {
        title: 'MDN: An overview of HTTP',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview',
        type: 'docs',
      },
      {
        title: 'HTTP Crash Course & Exploration (Traversy Media)',
        url: 'https://www.youtube.com/watch?v=iYM2zFP3Zn0',
        type: 'video',
      },
      {
        title: 'curl exercises (Julia Evans)',
        url: 'https://jvns.ca/blog/2019/08/27/curl-exercises/',
        type: 'article',
      },
      {
        title: 'Mess With DNS',
        url: 'https://messwithdns.net/',
        type: 'practice',
      },
    ],
  },

  {
    id: 'git-github',
    title: 'Git & GitHub Team Workflow',
    kind: 'main',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Foundations',
    order: 30,
    level: 'beginner',
    tasks: [
      {
        title: 'Topic 1: The Three Git Trees & State Inspection',
        guide: 'Understand the Working Directory, the Staging Area (Index), and the Commit History. Use git status and git diff to see exact unstaged and staged changes before making any commit.',
      },
      {
        title: 'Topic 2: Atomic Commits & Clean Conventional Messages',
        guide: 'Use git add -p (patch staging) to selectively stage logical hunks. Write clear conventional commit messages (feat:, fix:, refactor:, test:) that describe the intent and rationale.',
      },
      {
        title: 'Topic 3: Branching & Short-Lived Feature Branches',
        guide: 'Create isolated branches with "git switch -c feat/name" or "git checkout -b". Keep feature branches focused on a single responsibility to minimize conflicts and keep review scopes small.',
      },
      {
        title: 'Topic 4: Merge vs Rebase Workflow',
        guide: 'Understand git merge (creates merge commits) vs git rebase main (re-applies your commits on top of the latest main to produce a clean, linear project history without merge bubbles).',
      },
      {
        title: 'Topic 5: Conflict Resolution & Stashing',
        guide: 'Understand conflict markers (<<<<<<<, =======, >>>>>>>). Edit files manually to resolve conflicts cleanly, verify with git diff, and run git rebase --continue. Use git stash to pause uncommitted work.',
      },
      {
        title: 'Topic 6: History Inspection & Safe Undo Strategies',
        guide: 'Inspect commit graphs with git log --oneline --graph. Use git revert to safely undo public commits without rewriting history, and understand git reflog as your safety net for recovering lost commits.',
      },
      {
        title: 'Topic 7: GitHub PR Etiquette & Constructive Reviews',
        guide: 'Write informative PR descriptions with problem context, implementation notes, and testing proof (screenshots/terminal logs). Conduct respectful, thorough peer code reviews.',
      },
    ],
    description: 'Feature branches, rebasing vs merging, clean commits, pull requests, and code reviews.',
    whyItMatters: 'Directly maps to Mercari Git team workflow and HENNGE open-source collaboration.',
    requirementIds: ['mercari-git', 'hennge-oss'],
    estimatedHours: 10,
    resources: [
      {
        title: 'Learn Git Branching',
        url: 'https://learngitbranching.js.org/',
        type: 'practice',
      },
      {
        title: 'Pro Git Book',
        url: 'https://git-scm.com/book/en/v2',
        type: 'docs',
      },
      {
        title: 'Git and GitHub for Beginners - Crash Course (freeCodeCamp)',
        url: 'https://www.youtube.com/watch?v=RGOj5yH7evk',
        type: 'video',
      },
      {
        title: 'GitHub Skills',
        url: 'https://learn.github.com/skills',
        type: 'course',
      },
      {
        title: 'Atlassian Git Tutorials',
        url: 'https://www.atlassian.com/git/tutorials',
        type: 'article',
      },
      {
        title: 'Oh Shit, Git!?!',
        url: 'https://ohshitgit.com/',
        type: 'article',
      },
    ],
    projects: [
      {
        title: 'Project 1: Set Up a Team-Ready GitHub Repository',
        guide: 'Create a project repo with a .gitignore file (so secrets and node_modules are never uploaded), a clear README.md, and a .github/pull_request_template.md file (a checklist that auto-fills whenever someone opens a Pull Request).',
      },
      {
        title: 'Project 2: Practice Branching, Cleaning History & Fixing Conflicts',
        guide: 'Create a branch "git checkout -b feat/login", make 3 small messy commits, then run "git rebase -i HEAD~3" to combine ("squash") them into 1 clean commit. Next, edit the same line on two branches so Git asks you to resolve a merge conflict.',
      },
      {
        title: 'Project 3: Open & Self-Review a Real Pull Request',
        guide: 'Push your branch to GitHub, open a Pull Request (PR), write what changed and how you tested it, then read every changed line in the GitHub "Files changed" tab before merging.',
      },
      {
        title: 'Practice: Find a Buggy Commit Using git bisect',
        guide: 'git bisect uses binary search to find which past commit broke your code. Practice marking a good old commit and a bad new commit on a test repo until Git points to the exact commit that caused the bug.',
      },
    ],
  },

  {
    id: 'sec-languages',
    title: 'Stage 2 · Intermediate: Core Languages & DSA',
    kind: 'section',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    order: 40,
    description: 'Primary engineering languages and ongoing algorithmic problem-solving.',
    whyItMatters: 'Go + TypeScript + DSA form the core of both internships’ technical screens.',
    requirementIds: ['hennge-stack', 'mercari-backend-frontend'],
    resources: [],
  },

  {
    id: 'go-lang',
    title: 'Go (Golang)',
    kind: 'main',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    order: 50,
    level: 'intermediate',
    tasks: [
      {
        title: 'Topic 1: Go Type System & Value vs Pointer Semantics',
        guide: 'Understand structs, basic types, zero-value initialization, and the difference between passing values (copies) vs pointers (*T) to functions and method receivers.',
      },
      {
        title: 'Topic 2: Implicit Interfaces & Decoupling',
        guide: 'Master Go\'s implicit interface system (duck typing). Learn why small 1-to-2 method interfaces (like io.Reader and io.Writer) enable flexible, highly testable software architectures.',
      },
      {
        title: 'Topic 3: Explicit Error Handling & Wrapping',
        guide: 'Master idiomatic "if err != nil" pattern. Learn custom error structs, sentinel errors (errors.New), error wrapping with fmt.Errorf("%w", err), and inspection with errors.Is and errors.As.',
      },
      {
        title: 'Topic 4: Goroutines & Channel Communication',
        guide: 'Launch lightweight background concurrent tasks with "go func()". Use unbuffered channels for synchronous handoffs and buffered channels for async queues. Learn channel ownership and safe closing.',
      },
      {
        title: 'Topic 5: Channel Multiplexing with select',
        guide: 'Use the select statement to handle communication on multiple channels simultaneously, implement timeouts with time.After(), and implement non-blocking channel reads with default cases.',
      },
      {
        title: 'Topic 6: Concurrency Synchronization & Race Detection',
        guide: 'Protect shared memory using sync.Mutex, sync.RWMutex, and sync.WaitGroup. Run tests with the built-in race detector ("go test -race") to find and fix data races before production.',
      },
      {
        title: 'Topic 7: Context Propagation & Cancellation',
        guide: 'Pass context.Context across API layers. Use context.WithTimeout and context.WithCancel to stop ongoing database queries and HTTP requests when a client disconnects or times out.',
      },
    ],
    description: 'Structs, interfaces, error handling, goroutines/channels, net/http, and clean package structure.',
    whyItMatters: 'Go is a primary backend language at both HENNGE and Mercari.',
    requirementIds: ['hennge-stack', 'mercari-backend-frontend'],
    estimatedHours: 35,
    resources: [
      {
        title: 'A Tour of Go',
        url: 'https://go.dev/tour/',
        type: 'practice',
      },
      {
        title: 'Go by Example',
        url: 'https://gobyexample.com/',
        type: 'docs',
      },
      {
        title: 'Effective Go',
        url: 'https://go.dev/doc/effective_go',
        type: 'docs',
      },
      {
        title: 'Learn Go Programming - Full Course (freeCodeCamp)',
        url: 'https://www.youtube.com/watch?v=YS4e4q9oBaU',
        type: 'video',
      },
      {
        title: 'Learn Go with Tests',
        url: 'https://github.com/quii/learn-go-with-tests',
        type: 'course',
      },
      {
        title: '100 Go Mistakes and How to Avoid Them',
        url: 'https://100go.co/',
        type: 'article',
      },
    ],
    projects: [
      {
        title: 'Project 1: Build a Fast Website Link Checker CLI in Go (urlcheck)',
        guide: 'Write a Go command-line program that reads a list of 50+ URLs from a text file and checks if each returns HTTP 200 OK. Use goroutines (lightweight background workers) and channels so it checks 10 URLs at a time instead of waiting one by one.',
      },
      {
        title: 'Project 2: Organize Code Cleanly & Handle Errors Properly',
        guide: 'Split your Go code into "cmd/" (the entry point) and "internal/" (the logic). Instead of ignoring errors, wrap them with fmt.Errorf("checking %s: %w", url, err) so you always know where a failure happened.',
      },
      {
        title: 'Project 3: Turn Your CLI Into a Simple Web Server',
        guide: 'Use Go’s built-in "net/http" package to expose GET /healthz (returns "ok") and POST /check (accepts a JSON list of URLs and returns their status). Add graceful shutdown so pressing Ctrl+C waits for active requests to finish.',
      },
      {
        title: 'Verify: Run Go’s Race Detector With Zero Warnings',
        guide: 'When multiple goroutines touch the same variable, bugs happen randomly. Run "go test -race ./..." and "go vet ./..." in your terminal and fix any warnings until both pass cleanly.',
      },
    ],
  },

  {
    id: 'go-concurrency',
    title: 'Goroutines, Channels & Context',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'go-lang',
    side: 'right',
    order: 1,
    description: 'Cancellation with context.Context, worker pools, and avoiding race conditions.',
    whyItMatters: 'Essential for writing reliable Go backend services.',
    requirementIds: ['hennge-stack', 'mercari-backend-frontend'],
    estimatedHours: 8,
    resources: [
      {
        title: 'Go Blog: Pipelines and Cancellation',
        url: 'https://go.dev/blog/pipelines',
        type: 'article',
      },
      {
        title: 'Concurrency Is Not Parallelism (Rob Pike)',
        url: 'https://www.youtube.com/watch?v=cN_DpYBzKso',
        type: 'video',
      },
      {
        title: 'Go Concurrency Patterns: Context',
        url: 'https://go.dev/blog/context',
        type: 'article',
      },
      {
        title: 'Go Blog: Share Memory By Communicating',
        url: 'https://go.dev/blog/share-memory-by-communicating',
        type: 'article',
      },
      {
        title: 'Go by Example: Goroutines',
        url: 'https://gobyexample.com/goroutines',
        type: 'docs',
      },
      {
        title: 'Exercism Go Track',
        url: 'https://exercism.org/tracks/go',
        type: 'practice',
      },
    ],
  },

  {
    id: 'typescript',
    title: 'TypeScript',
    kind: 'main',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    order: 60,
    level: 'intermediate',
    tasks: [
      {
        title: 'Topic 1: Structural Typing & Interfaces vs Types',
        guide: 'Understand structural subtyping (duck typing in TypeScript). Learn when to use "interface" for extensible object models vs "type" aliases for unions and primitive aliases.',
      },
      {
        title: 'Topic 2: Union & Intersection Types',
        guide: 'Combine types with union ("|") for values that can be one of several options, and intersection ("&") to compose multiple object contracts into a unified shape.',
      },
      {
        title: 'Topic 3: Discriminated Unions & Type Narrowing',
        guide: 'Use a common literal property (e.g. type: "success" | "error") to create discriminated unions. Practice narrowing types with typeof, instanceof, in, and custom type guards (val is Type).',
      },
      {
        title: 'Topic 4: Generics & Type Constraints',
        guide: 'Write reusable, type-safe functions and interfaces with generics (<T>). Apply constraints (T extends { id: string }) so functions know what properties are safe to access.',
      },
      {
        title: 'Topic 5: Built-in Utility Types',
        guide: 'Master Partial<T>, Required<T>, Readonly<T>, Pick<T, K>, Omit<T, K>, and Record<K, T> to derive new types from existing models without repeating code.',
      },
      {
        title: 'Topic 6: Strict Mode & tsconfig.json Configuration',
        guide: 'Configure tsconfig.json with "strict": true, "noImplicitAny": true, and "strictNullChecks": true. Ensure backend API responses are strictly typed rather than typed as "any".',
      },
    ],
    description: 'Strict typing, unions, generics, type narrowing, async/await, and typing API payloads.',
    whyItMatters: 'Required for HENNGE full-stack and Mercari frontend tracks.',
    requirementIds: ['hennge-stack', 'mercari-backend-frontend'],
    estimatedHours: 18,
    resources: [
      {
        title: 'TypeScript Handbook',
        url: 'https://www.typescriptlang.org/docs/handbook/intro.html',
        type: 'docs',
      },
      {
        title: 'Type Challenges',
        url: 'https://github.com/type-challenges/type-challenges',
        type: 'practice',
      },
      {
        title: 'Total TypeScript: Beginners TypeScript',
        url: 'https://totaltypescript.com/tutorials/beginners-typescript',
        type: 'course',
      },
      {
        title: 'Learn TypeScript - Full Course (freeCodeCamp)',
        url: 'https://www.youtube.com/watch?v=SpwzRDUQ1GI',
        type: 'video',
      },
      {
        title: 'TypeScript Deep Dive',
        url: 'https://basarat.gitbook.io/typescript/',
        type: 'article',
      },
      {
        title: 'TypeHero',
        url: 'https://typehero.dev/',
        type: 'practice',
      },
    ],
    projects: [
      {
        title: 'Project 1: Turn On Strict TypeScript & Remove All "any" Types',
        guide: 'In tsconfig.json, turn on "strict": true. Go through a TypeScript project and replace every "any" (which turns off type checking) with real interfaces or types so the compiler catches typos before you even run the code.',
      },
      {
        title: 'Project 2: Build a Typed API Fetch Helper',
        guide: 'Write a reusable fetchJson<T>(url) function that returns either { ok: true, data: T } or { ok: false, error: string }. This forces your UI code to handle errors instead of crashing on undefined.',
      },
      {
        title: 'Project 3: Validate Incoming Data at Runtime With Zod',
        guide: 'TypeScript only checks types before your code runs—if a backend sends unexpected JSON, TS won’t catch it. Use the Zod library to define a schema that checks API responses at runtime and automatically generates the TS type.',
      },
    ],
  },

  {
    id: 'sec-fullstack',
    title: 'Stage 3 · Intermediate: Full-Stack & Data',
    kind: 'section',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    order: 68,
    description: 'Database modeling, APIs, React UIs, and automated testing.',
    whyItMatters: 'Combines your core languages into tested, persistent full-stack applications.',
    requirementIds: ['hennge-fullstack', 'mercari-sql', 'mercari-testing'],
    resources: [],
  },

  {
    id: 'react',
    title: 'React',
    kind: 'main',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    order: 90,
    level: 'intermediate',
    tasks: [
      {
        title: 'Topic 1: Functional Components & Unidirectional Data Flow',
        guide: 'Understand component composition, passing props down, and hoisting state up. Learn why React components must be pure functions with respect to their props and state.',
      },
      {
        title: 'Topic 2: State & Effects (useState, useEffect)',
        guide: 'Manage local component state with useState. Use useEffect only for synchronization with external systems, and ensure proper dependency array declarations and cleanup functions.',
      },
      {
        title: 'Topic 3: Persistent Values & Render Optimizations (useRef, useMemo, useCallback)',
        guide: 'Use useRef to store mutable values that don\'t trigger re-renders and access DOM elements directly. Use useMemo and useCallback to memoize expensive computations and stable callbacks.',
      },
      {
        title: 'Topic 4: Custom Hooks & Data Fetching with AbortController',
        guide: 'Encapsulate data fetching into reusable hooks (useApi). Use the native browser AbortController to cleanly cancel inflight HTTP requests when components unmount.',
      },
      {
        title: 'Topic 5: The 4 Universal UI States',
        guide: 'Always design explicit UI states for every view: (1) Loading spinner/skeleton, (2) Error banner with retry button, (3) Empty state with actionable call-to-action, and (4) Success data view.',
      },
      {
        title: 'Topic 6: Controlled Forms & Validation',
        guide: 'Build controlled inputs where React state controls the value. Implement validation, display specific field error messages, and handle 400 Bad Request responses cleanly.',
      },
    ],
    description: 'Components, hooks, state management, forms, data fetching, accessibility, and responsive UI.',
    whyItMatters: 'Core frontend skill for HENNGE full-stack and Mercari product UI.',
    requirementIds: [
      'hennge-stack',
      'hennge-fullstack',
      'mercari-backend-frontend',
      'mercari-product',
    ],
    estimatedHours: 28,
    resources: [
      {
        title: 'react.dev Official Learn',
        url: 'https://react.dev/learn',
        type: 'docs',
      },
      {
        title: 'Full Stack Open (Univ. of Helsinki)',
        url: 'https://fullstackopen.com/',
        type: 'course',
      },
      {
        title: 'Learn React JS - Full Course (freeCodeCamp / Bob Ziroll)',
        url: 'https://www.youtube.com/watch?v=x4rFhThSX04',
        type: 'video',
      },
      {
        title: 'Scrimba: Learn React (Interactive)',
        url: 'https://scrimba.com/',
        type: 'practice',
      },
      {
        title: 'Overreacted (Dan Abramov)',
        url: 'https://overreacted.io/',
        type: 'article',
      },
    ],
    projects: [
      {
        title: 'Project 1: Build a Multi-Page React + TypeScript Frontend',
        guide: 'Create Login, Dashboard, Detail, and Create/Edit pages connected to your real Go API. Keep each component small and focused on one job.',
      },
      {
        title: 'Project 2: Handle Loading, Empty & Error States Properly',
        guide: 'Real apps don’t just show data—show a loading spinner/skeleton while waiting, a helpful message when the list is empty, and a Retry button if the API fails.',
      },
      {
        title: 'Project 3: Make Forms Accessible & Mobile-Friendly',
        guide: 'Ensure every input has a <label>, pressing Tab moves cleanly through buttons, and the layout works on a narrow 375px phone screen without horizontal scrolling.',
      },
    ],
  },

  {
    id: 'sql-postgres',
    title: 'SQL & PostgreSQL',
    kind: 'main',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    order: 70,
    level: 'intermediate',
    tasks: [
      {
        title: 'Topic 1: Relational Schema Design & Foreign Keys',
        guide: 'Design normalized tables with primary keys (UUID / BigSerial) and establish 1:1, 1:N, and N:M relationships with ON DELETE CASCADE or RESTRICT foreign key constraints.',
      },
      {
        title: 'Topic 2: Database Normalization (1NF, 2NF, 3NF)',
        guide: 'Understand First Normal Form (atomic values), Second Normal Form (no partial dependencies), and Third Normal Form (no transitive dependencies) to prevent write anomalies.',
      },
      {
        title: 'Topic 3: Joins, Grouping & Aggregations',
        guide: 'Master INNER JOIN, LEFT JOIN, FULL OUTER JOIN, GROUP BY, and HAVING. Use aggregate functions (COUNT, SUM, AVG) and basic window functions for reporting.',
      },
      {
        title: 'Topic 4: Indexing Strategies (B-Tree & Composite Indexes)',
        guide: 'Understand how B-Tree indexes speed up lookups from O(N) to O(log N). Learn index cardinality and column order in composite indexes (most selective filter column first).',
      },
      {
        title: 'Topic 5: Query Execution Plans (EXPLAIN ANALYZE)',
        guide: 'Run EXPLAIN (ANALYZE, BUFFERS) to inspect actual query execution. Learn to spot costly Sequential Scans (Seq Scan), nested loops on large tables, and missing indexes.',
      },
      {
        title: 'Topic 6: ACID Transactions & Concurrency Control',
        guide: 'Understand Atomicity, Consistency, Isolation, and Durability. Learn BEGIN, COMMIT, and ROLLBACK, transaction isolation levels, and row-level locking with SELECT ... FOR UPDATE.',
      },
    ],
    description: 'Schema normalization, joins, indexes, transactions (ACID), migrations, and EXPLAIN.',
    whyItMatters: 'Explicitly listed by Mercari (SQL/RDBMS) and core to HENNGE full-stack apps.',
    requirementIds: ['mercari-sql', 'hennge-fullstack'],
    estimatedHours: 20,
    resources: [
      {
        title: 'PostgreSQL Tutorial',
        url: 'https://www.postgresqltutorial.com/',
        type: 'docs',
      },
      {
        title: 'PostgreSQL Docs: Performance Tips & EXPLAIN',
        url: 'https://www.postgresql.org/docs/current/performance-tips.html',
        type: 'docs',
      },
      {
        title: 'SQLBolt Interactive',
        url: 'https://sqlbolt.com/',
        type: 'practice',
      },
      {
        title: 'PGExercises: PostgreSQL Practice',
        url: 'https://pgexercises.com/',
        type: 'practice',
      },
      {
        title: 'Use The Index, Luke! (SQL Indexing Guide)',
        url: 'https://use-the-index-luke.com/',
        type: 'article',
      },
      {
        title: 'freeCodeCamp: PostgreSQL Full Course',
        url: 'https://www.youtube.com/watch?v=qw--VYLpxG4',
        type: 'video',
      },
    ],
    projects: [
      {
        title: 'Project 1: Design a 5-Table PostgreSQL Database for Your App',
        guide: 'Create tables for users, projects, items, tags, and activity_logs. Connect them with Foreign Keys (so an item cannot belong to a non-existent user) and add NOT NULL / UNIQUE rules so bad data cannot be saved.',
      },
      {
        title: 'Project 2: Practice Safe Multi-Step Updates (Transactions)',
        guide: 'A transaction (BEGIN ... COMMIT / ROLLBACK) means "do all of these SQL steps together, or undo all of them if anything fails." Write a query that creates an item AND inserts an activity_log row in one safe transaction.',
      },
      {
        title: 'Project 3: Speed Up a Slow Query With an Index',
        guide: 'Insert 50,000 fake rows into your database. Run "EXPLAIN ANALYZE SELECT ..." to see how many milliseconds it takes (it will do a slow Sequential Scan). Add a B-Tree index on the filtered column and run EXPLAIN ANALYZE again to see the speedup.',
      },
    ],
  },

  {
    id: 'rest-apis',
    title: 'REST APIs & Auth',
    kind: 'main',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    order: 80,
    level: 'intermediate',
    tasks: [
      {
        title: 'Topic 1: RESTful Resource Modeling & HTTP Verbs',
        guide: 'Model resources with plural nouns (/users, /orders). Use standard HTTP verbs: GET (read), POST (create), PUT (replace), PATCH (update), DELETE (remove) and appropriate status codes.',
      },
      {
        title: 'Topic 2: Request Validation & Error Response Payloads',
        guide: 'Validate request bodies, path parameters, and query strings. Return consistent, predictable JSON error payloads with clear error codes and human-readable messages.',
      },
      {
        title: 'Topic 3: Middleware Architecture in Go/Python',
        guide: 'Build HTTP middleware chaining for structured request/response logging, execution latency measurement, panic recovery, and CORS headers.',
      },
      {
        title: 'Topic 4: Password Hashing with Salt (bcrypt / argon2)',
        guide: 'Never store plain text passwords. Learn how one-way cryptographic hashing functions with adaptive salt (bcrypt, argon2id) protect passwords against rainbow tables and brute force.',
      },
      {
        title: 'Topic 5: JWT Token Issuance & Verification',
        guide: 'Understand JSON Web Tokens: Header, Payload (claims, subject, expiration exp), and Signature. Learn how to verify signatures using a shared HMAC secret or RSA/ECDSA public key.',
      },
      {
        title: 'Topic 6: Cross-Origin Resource Sharing (CORS) & Preflight',
        guide: 'Understand browser same-origin policy, OPTIONS preflight requests, Access-Control-Allow-Origin, allowed headers, and credentials handling.',
      },
    ],
    description: 'Resource modeling, status codes, pagination, validation, CORS, sessions, and JWT/OAuth2.',
    whyItMatters: 'Connects your React frontend and Go backend cleanly.',
    requirementIds: [
      'hennge-stack',
      'hennge-fullstack',
      'mercari-microservices',
      'mercari-product',
    ],
    estimatedHours: 14,
    resources: [
      {
        title: 'MDN: HTTP Overview',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview',
        type: 'docs',
      },
      {
        title: 'MDN: HTTP Authentication',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Authentication',
        type: 'docs',
      },
      {
        title: 'JWT.io: Introduction to JSON Web Tokens',
        url: 'https://jwt.io/introduction',
        type: 'docs',
      },
      {
        title: 'OAuth 2.0 Simplified (oauth.net)',
        url: 'https://oauth.net/2/',
        type: 'article',
      },
      {
        title: 'freeCodeCamp: APIs for Beginners (Full Course)',
        url: 'https://www.youtube.com/watch?v=Wou_SFnCZIk',
        type: 'video',
      },
      {
        title: 'Postman Learning Center',
        url: 'https://learning.postman.com/',
        type: 'practice',
      },
    ],
    projects: [
      {
        title: 'Project 1: Build CRUD Endpoints in Go Connected to Postgres',
        guide: 'Create REST endpoints: POST /items (create), GET /items (list with page limit), PATCH /items/{id} (update), and DELETE /items/{id}. Return clear JSON errors (400 Bad Request, 404 Not Found) when input is invalid.',
      },
      {
        title: 'Project 2: Add User Signup & Login Authentication',
        guide: 'Never store plain passwords—hash them with bcrypt before saving to Postgres. On login, verify the password and return a signed JWT token (or HTTP-only cookie) so only logged-in users can edit their own items.',
      },
      {
        title: 'Project 3: Add CORS & Test Every Endpoint',
        guide: 'Browsers block requests between localhost:5173 (React) and localhost:8080 (Go) unless your Go server sends CORS headers. Configure CORS for your frontend URL and test every endpoint with curl or Postman.',
      },
    ],
  },

  {
    id: 'testing',
    title: 'Automated Testing',
    kind: 'main',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    order: 100,
    level: 'intermediate',
    tasks: [
      {
        title: 'Topic 1: The Testing Pyramid & Test Types',
        guide: 'Understand unit tests (fast, isolated, testing pure logic), integration tests (verifying interactions with databases/APIs), and end-to-end tests (full user workflows).',
      },
      {
        title: 'Topic 2: Table-Driven Unit Testing in Go',
        guide: 'Write idiomatic Go tests using slice of test cases: struct { name, input, want, wantErr }. Loop over cases and run subtests with t.Run(tc.name, func(t *testing.T) { ... }).',
      },
      {
        title: 'Topic 3: Mocking & Dependency Decoupling',
        guide: 'Use interfaces to mock database access and third-party HTTP calls in unit tests so tests execute in milliseconds without external network dependencies.',
      },
      {
        title: 'Topic 4: HTTP Handler Testing with net/http/httptest',
        guide: 'Test HTTP handlers in Go using httptest.NewRecorder() and httptest.NewRequest() to verify status codes, headers, and response JSON without spinning up a live network server.',
      },
      {
        title: 'Topic 5: Frontend Component Testing (Vitest & RTL)',
        guide: 'Write React component tests with Vitest and React Testing Library. Test from the user\'s perspective using accessible queries (getByRole, getByText) and userEvent.',
      },
      {
        title: 'Topic 6: Edge Cases, Fuzzing & Code Coverage',
        guide: 'Check test coverage with "go test -cover". Always test boundary conditions: nil pointers, empty slices, zero values, expired tokens, and network timeout scenarios.',
      },
    ],
    description: 'Table-driven unit tests in Go, Vitest/Testing Library for React, and HTTP integration tests.',
    whyItMatters: 'Explicit Mercari requirement and crucial for HENNGE coding assignments.',
    requirementIds: ['mercari-testing'],
    estimatedHours: 14,
    resources: [
      {
        title: 'Learn Go with Tests',
        url: 'https://quii.gitbook.io/learn-go-with-tests/',
        type: 'course',
      },
      {
        title: 'Go Official testing Package Docs',
        url: 'https://pkg.go.dev/testing',
        type: 'docs',
      },
      {
        title: 'Vitest Guide',
        url: 'https://vitest.dev/guide/',
        type: 'docs',
      },
      {
        title: 'React Testing Library Intro',
        url: 'https://testing-library.com/docs/react-testing-library/intro/',
        type: 'docs',
      },
      {
        title: 'Dave Cheney: Prefer Table-Driven Tests',
        url: 'https://dave.cheney.net/2019/05/07/prefer-table-driven-tests',
        type: 'article',
      },
      {
        title: 'React Testing Tutorial (Vitest & RTL)',
        url: 'https://www.youtube.com/watch?v=QAw-lS_Vp9I',
        type: 'video',
      },
    ],
    projects: [
      {
        title: 'Project 1: Write Table-Driven Unit Tests in Go',
        guide: 'In Go, a "table-driven test" is a list of test cases (input + expected output) looped over with t.Run(). Write tests for your validation and business logic functions covering normal inputs, empty strings, and bad data.',
      },
      {
        title: 'Project 2: Test Your Go API Endpoints Automatically',
        guide: 'Use Go’s "net/http/httptest" package to send fake HTTP requests to your router in tests without needing to manually click around in a browser.',
      },
      {
        title: 'Project 3: Write Frontend Component Tests With Vitest',
        guide: 'Use Vitest + React Testing Library to render your React form in a test, type into inputs, click Submit, and verify that validation errors or success messages appear.',
      },
    ],
  },

  {
    id: 'sec-cloud',
    title: 'Stage 4 · Advanced: Cloud & DevOps',
    kind: 'section',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Cloud & DevOps',
    order: 110,
    description: 'Packaging, automating, and deploying software in production-like environments.',
    whyItMatters: 'Covers HENNGE electives (Docker, AWS, CI/CD) and Mercari cloud.',
    requirementIds: [
      'hennge-docker',
      'hennge-aws',
      'hennge-cicd-iac',
      'mercari-cloud',
    ],
    resources: [],
  },

  {
    id: 'docker',
    title: 'Docker & Compose',
    kind: 'main',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Cloud & DevOps',
    order: 120,
    level: 'advanced',
    tasks: [
      {
        title: 'Topic 1: Containers vs VMs & Image Layers',
        guide: 'Understand Linux namespaces and cgroups powering container isolation. Learn how Docker builds images in cached read-only layers and how layer order affects build speed.',
      },
      {
        title: 'Topic 2: Multi-Stage Dockerfile Construction',
        guide: 'Write multi-stage Dockerfiles: compile Go in a heavy build stage (golang:alpine), then copy only the compiled static binary into a minimal runtime base (scratch/distroless <20MB).',
      },
      {
        title: 'Topic 3: Container Security & Non-Root Execution',
        guide: 'Never run containers as root in production. Create an unprivileged user (USER 10001:10001), drop unnecessary Linux capabilities, and make root filesystems read-only where possible.',
      },
      {
        title: 'Topic 4: Context Hygiene & .dockerignore',
        guide: 'Create strict .dockerignore files to exclude .git, node_modules, secrets (.env), and local binaries from entering the Docker build context and slowing builds.',
      },
      {
        title: 'Topic 5: Multi-Service Compose & DNS Discovery',
        guide: 'Define multi-service environments in docker-compose.yml (e.g. API + Database + Cache). Use custom bridge networks for internal container DNS resolution by service name.',
      },
      {
        title: 'Topic 6: Named Volumes & Service Health Checks',
        guide: 'Use named volumes for persistent database storage across container restarts. Define healthcheck directives and "depends_on: condition: service_healthy" to prevent startup races.',
      },
    ],
    description: 'Writing slim multi-stage Dockerfiles, volumes, networks, and local multi-service stacks.',
    whyItMatters: 'HENNGE elective + standard local dev environment for Mercari.',
    requirementIds: ['hennge-docker', 'mercari-cloud'],
    estimatedHours: 10,
    resources: [
      {
        title: 'Docker Official Getting Started',
        url: 'https://docs.docker.com/get-started/',
        type: 'docs',
      },
      {
        title: 'Docker Docs: Multi-Stage Builds',
        url: 'https://docs.docker.com/build/building/multi-stage/',
        type: 'docs',
      },
      {
        title: 'TechWorld with Nana: Docker Full Course',
        url: 'https://www.youtube.com/watch?v=3c-iBn73dDE',
        type: 'video',
      },
      {
        title: 'Play with Docker (Interactive Sandbox)',
        url: 'https://labs.play-with-docker.com/',
        type: 'practice',
      },
      {
        title: 'Play with Docker Classroom',
        url: 'https://training.play-with-docker.com/',
        type: 'course',
      },
    ],
    projects: [
      {
        title: 'Project 1: Package Your Go Backend Into a Small Docker Image',
        guide: 'A multi-stage Dockerfile builds your Go app in stage 1 (with the full Go compiler), then copies ONLY the compiled binary into a tiny Alpine Linux image in stage 2 so the final container is small and fast to download.',
      },
      {
        title: 'Project 2: Package Your React Frontend With Nginx',
        guide: 'Create a Dockerfile for your React app that runs "npm run build" and copies the dist/ folder into an Nginx web server container.',
      },
      {
        title: 'Project 3: Run Everything With One Command (docker compose up)',
        guide: 'Write a docker-compose.yml file that starts Postgres, your Go API, and your React web app together. Add a healthcheck on Postgres so the Go API waits until the database is ready before starting.',
      },
    ],
  },

  {
    id: 'aws-cloud',
    title: 'AWS Fundamentals',
    kind: 'main',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Cloud & DevOps',
    order: 130,
    level: 'advanced',
    tasks: [
      {
        title: 'Topic 1: IAM Least-Privilege & Credential Lockdown',
        guide: 'Lock down the AWS root account with hardware/virtual MFA. Create IAM users with least-privilege policies, use IAM Roles for EC2/ECS instead of hardcoded API keys.',
      },
      {
        title: 'Topic 2: Custom VPC Topology & Subnet Partitioning',
        guide: 'Design a Virtual Private Cloud with CIDR blocks (/16). Create public subnets (connected to Internet Gateway for ALBs) and private subnets (for backend apps and databases).',
      },
      {
        title: 'Topic 3: Routing, NAT Gateways & Stateful Firewalls',
        guide: 'Configure route tables: public route 0.0.0.0/0 to IGW, private route to NAT Gateway for safe outbound updates. Learn Security Groups (stateful) vs Network ACLs (stateless).',
      },
      {
        title: 'Topic 4: S3 Object Storage & Bucket Security',
        guide: 'Create S3 buckets with server-side encryption (SSE-S3). Configure bucket policies, CORS for web uploads, and generate presigned URLs for secure direct-to-S3 file uploads.',
      },
      {
        title: 'Topic 5: Serverless Containers with AWS ECS Fargate',
        guide: 'Understand ECS Clusters, Task Definitions (container CPU/memory, ports, environment variables), and Services. Deploy containers with serverless Fargate compute.',
      },
      {
        title: 'Topic 6: VPC Gateway Endpoints for S3 & DynamoDB',
        guide: 'Create VPC Gateway Endpoints for Amazon S3 and DynamoDB to route traffic directly across the AWS private network backbone without paying NAT Gateway data transfer fees.',
      },
    ],
    description: 'IAM least privilege, S3, EC2/ECS, RDS, VPC basics, and deploying a live full-stack app.',
    whyItMatters: 'HENNGE uses AWS heavily; Mercari requires cloud infrastructure experience.',
    requirementIds: ['hennge-aws', 'mercari-cloud'],
    estimatedHours: 16,
    resources: [
      {
        title: 'AWS Cloud Practitioner Essentials (Free)',
        url: 'https://explore.skillbuilder.aws/',
        type: 'course',
      },
      {
        title: 'freeCodeCamp: AWS Cloud Practitioner Course',
        url: 'https://www.youtube.com/watch?v=7HKot-brXFE',
        type: 'video',
      },
      {
        title: 'AWS IAM Documentation',
        url: 'https://docs.aws.amazon.com/iam/',
        type: 'docs',
      },
      {
        title: 'Amazon S3 User Guide',
        url: 'https://docs.aws.amazon.com/s3/',
        type: 'docs',
      },
      {
        title: 'Amazon VPC User Guide',
        url: 'https://docs.aws.amazon.com/vpc/',
        type: 'docs',
      },
      {
        title: 'The Amazon Builders\' Library',
        url: 'https://aws.amazon.com/builders-library/',
        type: 'article',
      },
    ],
    projects: [
      {
        title: 'Project 1: Lock Down Your AWS Account Safely',
        guide: 'Turn on MFA (two-factor login), create a separate non-root IAM user for daily work, and set a $5 billing alarm in AWS Budgets so you never get a surprise bill.',
      },
      {
        title: 'Project 2: Create a Cloud Database (RDS) & File Bucket (S3)',
        guide: 'Spin up a free-tier PostgreSQL database on AWS RDS (only allowing connections from your server, not the public internet) and an S3 bucket for storing uploaded files.',
      },
      {
        title: 'Project 3: Deploy Your Live App to AWS & Share the URL',
        guide: 'Run your Dockerized Go API on an AWS EC2 server (or ECS) behind HTTPS, connect it to RDS, host your React frontend, and draw a simple diagram in your README showing how traffic flows.',
      },
    ],
  },

  {
    id: 'cicd-pipelines',
    title: 'CI/CD (GitHub Actions)',
    kind: 'main',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Cloud & DevOps',
    order: 140,
    level: 'advanced',
    tasks: [
      {
        title: 'Topic 1: CI/CD Fundamentals & Workflow Triggers',
        guide: 'Understand continuous integration (validating code on every commit) and continuous delivery (automated deployment). Configure GitHub Actions workflows with on: push and pull_request.',
      },
      {
        title: 'Topic 2: Automated Quality Gates on Pull Requests',
        guide: 'Build CI jobs that execute linters (golangci-lint, eslint), type checkers (tsc --noEmit), and automated unit test suites with coverage reports before permitting PR merges.',
      },
      {
        title: 'Topic 3: Secure Secrets & Environment Approvals',
        guide: 'Store credentials in GitHub Repository Secrets. Use protected GitHub Environments with required reviewers for production deployments.',
      },
      {
        title: 'Topic 4: Automated Container Build & Registry Publishing',
        guide: 'Use docker/build-push-action in GitHub Actions to build multi-architecture Docker images, cache layers via GitHub cache, and tag/push images to Docker Hub or AWS ECR.',
      },
      {
        title: 'Topic 5: OpenID Connect (OIDC) Passwordless Cloud Auth',
        guide: 'Configure AWS IAM OIDC identity providers to allow GitHub Actions runners to assume IAM roles temporarily without storing long-lived AWS secret keys in GitHub.',
      },
    ],
    description: 'Automated lint, test, build, and deploy workflows on pull requests.',
    whyItMatters: 'Covers HENNGE CI/CD elective and reinforces Mercari testing & Git workflow.',
    requirementIds: ['hennge-cicd-iac', 'mercari-testing'],
    estimatedHours: 6,
    resources: [
      {
        title: 'GitHub Actions Docs',
        url: 'https://docs.github.com/en/actions',
        type: 'docs',
      },
      {
        title: 'TechWorld with Nana: GitHub Actions Tutorial',
        url: 'https://www.youtube.com/watch?v=R8_veQiYBjI',
        type: 'video',
      },
      {
        title: 'freeCodeCamp: The CI/CD Handbook (GitHub Actions)',
        url: 'https://www.freecodecamp.org/news/the-ci-cd-handbook-learn-continuous-integration-and-delivery-with-github-actions-docker-and-google-cloud-run/',
        type: 'article',
      },
      {
        title: 'GitHub Skills (Interactive Exercises)',
        url: 'https://skills.github.com',
        type: 'practice',
      },
    ],
    projects: [
      {
        title: 'Project 1: Auto-Run Tests on Every Pull Request (CI)',
        guide: 'CI (Continuous Integration) means GitHub automatically checks your code whenever you push. Create .github/workflows/ci.yml that starts a temporary Postgres database and runs "go test ./..." and "npm test".',
      },
      {
        title: 'Project 2: Auto-Build & Publish Your Docker Image (CD)',
        guide: 'CD (Continuous Delivery) means shipping automatically when code is merged to main. Add a step that builds your Docker image and pushes it to GitHub Container Registry (ghcr.io) so your server can pull the latest version.',
      },
    ],
  },

  {
    id: 'sec-career',
    title: 'Stage 5 · Internship-Ready: OSS & Applications',
    kind: 'section',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Applications',
    order: 150,
    description: 'Turning skills into proof: OSS contributions, resume, and coding interviews.',
    whyItMatters: 'Both internships screen heavily on real projects, GitHub activity, and problem-solving.',
    requirementIds: [
      'hennge-oss',
      'mercari-oss',
      'hennge-japan',
      'mercari-backend-frontend',
    ],
    resources: [],
  },

  {
    id: 'oss-contribution',
    title: 'Open Source Contribution',
    kind: 'main',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Applications',
    order: 160,
    level: 'advanced',
    tasks: [
      {
        title: 'Topic 1: Finding Beginner-Friendly Repos & Issues',
        guide: 'Search GitHub using "good first issue" and "help wanted" labels. Look for active repositories with responsive maintainers and clear CONTRIBUTING.md guidelines.',
      },
      {
        title: 'Topic 2: Navigating & Reading Unfamiliar Codebases',
        guide: 'Trace project entry points (main.go, index.ts), read configuration files, and understand the project architecture before attempting to write code.',
      },
      {
        title: 'Topic 3: Local Setup & Issue Reproduction',
        guide: 'Fork the repository, clone locally, and set up the development environment. Always write a minimal failing test or reproducible script verifying the issue before fixing it.',
      },
      {
        title: 'Topic 4: Clean Git Etiquette & Commit Signing',
        guide: 'Create clean, atomic commits on a descriptive branch. Sign commits with SSH or GPG keys to display the verified badge on GitHub.',
      },
      {
        title: 'Topic 5: PR Submissions & Maintainer Collaboration',
        guide: 'Open a PR referencing the issue ("Fixes #123"). Explain what was changed, why, and how you tested it. Welcome maintainer feedback and iterate gracefully.',
      },
    ],
    description: 'Finding good first issues, reproducing bugs, submitting clean PRs, or maintaining a useful OSS tool.',
    whyItMatters: 'Explicitly valued by both HENNGE and Mercari.',
    requirementIds: ['hennge-oss', 'mercari-oss'],
    estimatedHours: 15,
    resources: [
      {
        title: 'First Contributions (Hands-on PR Sandbox)',
        url: 'https://github.com/firstcontributions/first-contributions',
        type: 'practice',
      },
      {
        title: 'Open Source Guides: How to Contribute',
        url: 'https://opensource.guide/how-to-contribute/',
        type: 'docs',
      },
      {
        title: 'GitHub Docs: Finding Ways to Contribute to Open Source',
        url: 'https://docs.github.com/en/get-started/exploring-projects-on-github/finding-ways-to-contribute-to-open-source-on-github',
        type: 'docs',
      },
      {
        title: 'Good First Issue (Curated Beginner Issues)',
        url: 'https://goodfirstissue.dev/',
        type: 'practice',
      },
      {
        title: 'Complete Guide to Open Source - How to Contribute (freeCodeCamp)',
        url: 'https://www.youtube.com/watch?v=yzeVMecydCE',
        type: 'video',
      },
    ],
    projects: [
      {
        title: 'Project 1: Run an Open-Source Project Locally & Reproduce a Bug',
        guide: 'Pick a Go or TypeScript project from goodfirstissues.com, clone it, get its tests passing on your laptop, and read how the codebase is organized before touching any code.',
      },
      {
        title: 'Project 2: Get 2 Real Pull Requests Merged',
        guide: 'Fix a small bug, add missing unit tests, or fix broken documentation. Open a clean PR, politely respond to any maintainer feedback, and get it merged into the main repo.',
      },
      {
        title: 'Project 3: Publish Your Own Mini Open-Source Tool',
        guide: 'Publish 1 useful CLI tool or library you wrote on GitHub with a clear README, an MIT License, unit tests, and a working GitHub Actions badge.',
      },
    ],
  },

  {
    id: 'coding-challenges',
    title: 'Coding Challenge Prep',
    kind: 'main',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    order: 65,
    level: 'intermediate',
    tasks: [
      {
        title: 'Topic 1: Big-O Time & Space Complexity Analysis',
        guide: 'Analyze algorithms intuitively: constant O(1), logarithmic O(log N), linear O(N), linearithmic O(N log N), and quadratic O(N^2). Understand call stack space in recursive algorithms.',
      },
      {
        title: 'Topic 2: Two-Pointer & Sliding Window Techniques',
        guide: 'Master two pointers (opposite ends for sorted arrays, fast/slow for cycle detection) and fixed/dynamic sliding window for substring and sub-array optimization.',
      },
      {
        title: 'Topic 3: Hash Maps & Frequency Counting',
        guide: 'Use hash tables for O(1) lookups, element frequency counting, grouping anagrams, and two-sum style difference matching.',
      },
      {
        title: 'Topic 4: Stacks, Monotonic Stacks & Queues',
        guide: 'Apply LIFO and FIFO data structures for valid parentheses, daily temperatures (monotonic stack), and bread-first search queues.',
      },
      {
        title: 'Topic 5: Binary Trees & Tree Traversals',
        guide: 'Master tree traversal techniques: pre-order, in-order, post-order DFS (recursion and iterative stack) and level-order BFS (queue).',
      },
      {
        title: 'Topic 6: Graph Representation & Traversal (BFS & DFS)',
        guide: 'Represent graphs via adjacency lists. Implement Breadth-First Search (shortest path in unweighted graph) and Depth-First Search (cycle detection, connected components).',
      },
    ],
    description: 'Arrays, hash maps, trees, graphs, DP basics, and writing clean timed solutions in Go/TS.',
    whyItMatters: 'Prepares you for HENNGE admission challenge and Mercari coding assessments.',
    requirementIds: ['mercari-backend-frontend', 'hennge-stack'],
    estimatedHours: 40,
    resources: [
      {
        title: 'NeetCode Interactive DSA Roadmap',
        url: 'https://neetcode.io/roadmap',
        type: 'course',
      },
      {
        title: 'Grind 75 (Customizable LeetCode Study Plan)',
        url: 'https://www.techinterviewhandbook.org/grind75',
        type: 'practice',
      },
      {
        title: 'Exercism (Language Fluency & Mentored Exercises)',
        url: 'https://exercism.org/',
        type: 'practice',
      },
      {
        title: 'freeCodeCamp JavaScript Algorithms and Data Structures',
        url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/',
        type: 'course',
      },
      {
        title: 'NeetCode YouTube (Algorithm & Coding Interview Walkthroughs)',
        url: 'https://www.youtube.com/@NeetCode',
        type: 'video',
      },
    ],
    projects: [
      {
        title: 'Project 1: Build Your "dsa-solutions" Practice Repo (30 Core Problems)',
        guide: 'Solve 30 beginner-to-medium problems (Arrays, Hash Maps, Two Pointers, Sliding Window) from NeetCode in Go or TypeScript. Save each solution in GitHub with a unit test and a 1-line comment explaining its speed (Big-O time/space).',
      },
      {
        title: 'Project 2: Master Trees & Graphs (25 Problems)',
        guide: 'Solve 25 problems using Breadth-First Search (BFS, level-by-level) and Depth-First Search (DFS, exploring one path deeply) on binary trees and grids. These are the most common interview patterns.',
      },
      {
        title: 'Practice: Complete 3 Timed 60-Minute Mock Tests',
        guide: 'Set a 60-minute timer on HackerRank or LeetCode without AI help. Focus on writing readable variable names and testing edge cases (empty list, single item, duplicate values)—Mercari grades code cleanliness, not just passing tests.',
      },
    ],
  },

  {
    id: 'cv-cover-letter',
    title: 'CV & Cover Letter (Japan Tech)',
    kind: 'main',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Applications',
    order: 180,
    level: 'intermediate',
    tasks: [
      {
        title: 'Topic 1: 1-Page Tech CV Layout & Section Hierarchy',
        guide: 'Design a clean, 1-page single-column resume. Order sections: Contact info, Technical Skills (Languages, Frameworks, Cloud, Tools), Projects, Experience/Education.',
      },
      {
        title: 'Topic 2: Action-Verb + Quantifiable Impact Bullet Formula',
        guide: 'Write every project bullet using: "Accomplished [X] as measured by [Y] by doing [Z]" (e.g. "Built Go microservice handling 5,000 req/sec with <15ms latency").',
      },
      {
        title: 'Topic 3: Aligning with Company Values (Eat Unripe Fruits / Go Bold)',
        guide: 'Tailor cover letters to show alignment with HENNGE\'s "Eat Unripe Fruits" (early adopter mindset) and Mercari\'s "Go Bold" values with concrete personal examples.',
      },
      {
        title: 'Topic 4: Motivation for Living & Building in Japan',
        guide: 'Articulate why you want to work in Tokyo, demonstrating genuine interest in Japan\'s technology ecosystem, cultural adaptability, and long-term career vision.',
      },
      {
        title: 'Topic 5: The STAR Behavioral Interview Framework',
        guide: 'Prepare 5 distinct stories using Situation, Task, Action, and Result to excel in behavioral interview questions about conflict, technical setbacks, and teamwork.',
      },
    ],
    description: 'Quantified project bullets, concise 1-page tech CV, and tailored motivation for Tokyo internships.',
    whyItMatters: 'First impression for HENNGE GIP and Mercari recruiters.',
    requirementIds: ['hennge-year', 'hennge-japan', 'mercari-language'],
    estimatedHours: 8,
    resources: [
      {
        title: 'Tech Interview Handbook: Software Engineer Resume Guide',
        url: 'https://www.techinterviewhandbook.org/resume/',
        type: 'article',
      },
      {
        title: 'Jake\'s Resume LaTeX Template (Overleaf)',
        url: 'https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs',
        type: 'practice',
      },
      {
        title: 'GitHub Docs: Managing Your Profile README',
        url: 'https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme',
        type: 'docs',
      },
      {
        title: 'Tech Interview Handbook: Behavioral Interview & STAR Guide',
        url: 'https://www.techinterviewhandbook.org/behavioral-interview/',
        type: 'article',
      },
      {
        title: 'Tech Interview Handbook (Open-Source Prep Repo)',
        url: 'https://github.com/yangshun/tech-interview-handbook',
        type: 'docs',
      },
    ],
    projects: [
      {
        title: 'Project 1: Write Your 1-Page Engineering CV',
        guide: 'Keep it strictly 1 page. For each project, write 2–3 bullets in the format "Built X using Y, resulting in Z" (for example: "Built a Go REST API with Postgres indexes and GitHub Actions CI, cutting query time from 120ms to 8ms").',
      },
      {
        title: 'Project 2: Draft Your HENNGE & Mercari Cover Letters',
        guide: 'Explain clearly why you want to build software in Tokyo, which of their products/values excite you (always write HENNGE in all-caps!), and link your best live project.',
      },
      {
        title: 'Practice: Prepare 5 STAR Interview Stories',
        guide: 'STAR stands for Situation, Task, Action, Result. Write short bullet notes for 5 real stories: a hard bug you fixed, a team disagreement, a time you learned something fast, shipping for real users, and using AI tools safely.',
      },
    ],
  },

  {
    id: 'sec-hennge-deep',
    title: 'Stage 4 · Advanced: HENNGE Electives & Fit',
    kind: 'section',
    track: 'hennge',
    targets: ['H'],
    section: 'HENNGE Focus',
    order: 10,
    description: 'Topics specific to HENNGE Global Internship Program.',
    whyItMatters: 'Helps you hit 3+ electives and ace the GIP admission challenge.',
    requirementIds: ['hennge-distributed', 'hennge-cicd-iac', 'hennge-japan'],
    resources: [],
  },

  {
    id: 'distributed-systems',
    title: 'Distributed Systems Basics',
    kind: 'main',
    track: 'hennge',
    targets: ['H'],
    section: 'HENNGE Focus',
    order: 20,
    level: 'advanced',
    tasks: [
      {
        title: 'Topic 1: Network Realities & Failure Domains',
        guide: 'Understand the fallacies of distributed computing: network latency is not zero, bandwidth is not infinite, and network partitions happen. Design for partial failure.',
      },
      {
        title: 'Topic 2: Asynchronous Queuing with AWS SQS',
        guide: 'Decouple fast HTTP producers from slower backend consumers using message queues. Master standard vs FIFO queues, visibility timeout, and Dead-Letter Queues (DLQ).',
      },
      {
        title: 'Topic 3: In-Memory Caching & Eviction with Redis',
        guide: 'Implement the Cache-Aside pattern with Redis. Set TTL expiration policies, and mitigate Cache Stampede (Thundering Herd) using mutex locking or probabilistic early expiration.',
      },
      {
        title: 'Topic 4: Idempotency in Distributed APIs',
        guide: 'Design APIs where repeated requests produce the same side-effects. Use idempotency keys and unique database constraints to prevent duplicate payments or operations.',
      },
      {
        title: 'Topic 5: Resilience: Retries, Backoff & Circuit Breakers',
        guide: 'Implement exponential backoff with full jitter to avoid slamming struggling services. Use circuit breakers to fail fast when downstream services are completely down.',
      },
    ],
    description: 'CAP theorem, idempotency, message queues, caching (Redis), rate limiting, and retries.',
    whyItMatters: 'One of HENNGE’s 5 elective pillars.',
    requirementIds: ['hennge-distributed'],
    estimatedHours: 16,
    resources: [
      {
        title: 'System Design Primer',
        url: 'https://github.com/donnemartin/system-design-primer',
        type: 'docs',
      },
      {
        title: 'MIT 6.5840 (6.824) Distributed Systems',
        url: 'https://pdos.csail.mit.edu/6.5840/',
        type: 'course',
      },
      {
        title: 'Martin Kleppmann: Distributed Systems Lectures',
        url: 'https://www.youtube.com/playlist?list=PLeKd45zvjcDFUEv_ohr_HdUFe97RItdiB',
        type: 'video',
      },
      {
        title: 'The Amazon Builders\' Library (Distributed Systems)',
        url: 'https://aws.amazon.com/builders-library/',
        type: 'article',
      },
    ],
    projects: [
      {
        title: 'Project 1: Speed Up Your Go API With a Redis Cache',
        guide: 'Redis is an ultra-fast in-memory store. In your Go API, check Redis first when reading an item; if it’s not there, read from Postgres, save it in Redis for 60 seconds (TTL), and delete the Redis key whenever the item is updated.',
      },
      {
        title: 'Project 2: Build a Background Job Worker With Safe Retries',
        guide: 'Slow tasks (like sending emails) shouldn’t block an API response. Push jobs onto a Redis queue, process them in a separate Go worker, and retry failed jobs with increasing wait times (1s, 2s, 4s = exponential backoff) without duplicating work.',
      },
      {
        title: 'Project 3: Add Rate Limiting to Protect Your API',
        guide: 'Prevent one user from spamming your server by counting their requests per minute in Redis and returning HTTP 429 (Too Many Requests) if they go over the limit.',
      },
    ],
  },

  {
    id: 'iac-terraform',
    title: 'Infrastructure as Code (Terraform)',
    kind: 'optional',
    track: 'hennge',
    targets: ['H'],
    section: 'HENNGE Focus',
    parentId: 'distributed-systems',
    side: 'right',
    order: 1,
    description: 'Defining AWS resources declaratively with Terraform state and modules.',
    whyItMatters: 'Pairs with CI/CD for the HENNGE CI/CD or IaC elective.',
    requirementIds: ['hennge-cicd-iac'],
    estimatedHours: 10,
    resources: [
      {
        title: 'HashiCorp Terraform Tutorials',
        url: 'https://developer.hashicorp.com/terraform/tutorials',
        type: 'docs',
      },
      {
        title: 'Terraform Configuration Language Docs',
        url: 'https://developer.hashicorp.com/terraform/language',
        type: 'docs',
      },
      {
        title: 'HashiCorp Terraform AWS Get Started',
        url: 'https://developer.hashicorp.com/terraform/tutorials/aws-get-started',
        type: 'course',
      },
      {
        title: 'Terraform Best Practices',
        url: 'https://www.terraform-best-practices.com/',
        type: 'article',
      },
      {
        title: 'freeCodeCamp: HashiCorp Terraform Associate Course',
        url: 'https://www.youtube.com/watch?v=SPcwo0Gq9T8',
        type: 'video',
      },
    ],
  },

  {
    id: 'japan-career-prep',
    title: 'HENNGE GIP Culture & Japan Motivation',
    kind: 'main',
    track: 'hennge',
    targets: ['H'],
    section: 'HENNGE Focus',
    order: 30,
    level: 'intermediate',
    tasks: [
      {
        title: 'Topic 1: The 5-Pillar Qualification Matrix Strategy',
        guide: 'HENNGE explicitly requires mastery in at least 3 of 5 pillars (AWS, DevOps/IaC, Containers, Full-Stack, Distributed Systems). Identify your strongest 3 pillars and align project proof.',
      },
      {
        title: 'Topic 2: RFC 6238 TOTP Cryptographic Math',
        guide: 'Understand Time-based One-Time Passwords: calculate 30-second time-steps T = floor((CurrentTime - T0) / 30), pack into 8-byte big-endian binary buffer, and compute HMAC-SHA1.',
      },
      {
        title: 'Topic 3: Dynamic Truncation & Bitwise Masking',
        guide: 'Read the low 4 bits of the last hash byte (hash[19] & 0x0F) to find the offset. Read 4 bytes from that offset, mask MSB with & 0x7FFFFFFF, and modulo by 1,000,000 for a 6-digit code.',
      },
      {
        title: 'Topic 4: Academic Timeline & University Synergy',
        guide: 'Map university semesters (WD 123, CC 103, CC 104, CSE 133, IAS 134) to HENNGE GIP application cycles (2nd year foundations -> 3rd/4th year application intake).',
      },
      {
        title: 'Topic 5: Technical Architecture Interview Defense',
        guide: 'Practice explaining architectural choices verbally in English: why DynamoDB instead of PostgreSQL, why Goroutines instead of OS threads, and trade-offs of microservices.',
      },
    ],
    description: 'Understanding HENNGE’s English-first Tokyo engineering culture and writing an authentic GIP essay.',
    whyItMatters: 'HENNGE explicitly evaluates genuine interest in working in Japan.',
    requirementIds: ['hennge-japan'],
    estimatedHours: 4,
    resources: [
      {
        title: 'HENNGE Global Internship Program (GIP) Official Page',
        url: 'https://hennge.com/global/gip/',
        type: 'docs',
      },
      {
        title: 'HENNGE Engineering & GIP Blog (Medium)',
        url: 'https://medium.com/henngeblog',
        type: 'article',
      },
      {
        title: 'TokyoDev: Articles & Guides for Software Engineers in Japan',
        url: 'https://www.tokyodev.com/articles',
        type: 'article',
      },
      {
        title: 'Japan Dev Blog: Tech Careers, Visas & Salaries in Japan',
        url: 'https://japan-dev.com/blog',
        type: 'article',
      },
    ],
    projects: [
      {
        title: 'Project 1: Practice 2 Spec-Driven Coding Challenges (Zero AI)',
        guide: 'HENNGE screens out AI-generated challenge code and prefers clean, concise solutions (<150 lines). Pick 2 specification tasks (like generating a TOTP code or parsing structured input + sending an authenticated HTTP POST) and write them 100% by hand with tests.',
      },
      {
        title: 'Project 2: Study 3+ HENNGE GIP Intern Blogs',
        guide: 'Read past intern posts on medium.com/henngeblog (especially Filipino alumni like Krizza Bullecer) and note what the sandbox projects, 1-on-1 mentorship, and Shibuya office culture are actually like.',
      },
      {
        title: 'Verify: Check Your 3rd-Year Timeline & Draft Your Japan Essay',
        guide: 'HENNGE requires 3rd-year+ student status when the internship starts. Confirm which upcoming batch (Jun–Jul, Aug–Sep, Oct, or Jan–Feb) fits your school calendar and write a genuine essay on why you want to work in Japan.',
      },
    ],
  },

  {
    id: 'sec-mercari-deep',
    title: 'Stage 4 · Advanced: Mercari Engineering & Product',
    kind: 'section',
    track: 'mercari',
    targets: ['M'],
    section: 'Mercari Focus',
    order: 10,
    description: 'Skills emphasized by Mercari’s SWE internship rubric.',
    whyItMatters: 'Covers microservices, product shipping, AI-assisted dev, and language readiness.',
    requirementIds: [
      'mercari-microservices',
      'mercari-product',
      'mercari-ai',
      'mercari-language',
    ],
    resources: [],
  },

  {
    id: 'microservices-arch',
    title: 'Microservices & gRPC Basics',
    kind: 'main',
    track: 'mercari',
    targets: ['M'],
    section: 'Mercari Focus',
    order: 20,
    level: 'advanced',
    tasks: [
      {
        title: 'Topic 1: Service Boundaries & Bounded Contexts',
        guide: 'Decompose applications by business domain rather than technical layers. Apply the database-per-service pattern to prevent hidden coupling.',
      },
      {
        title: 'Topic 2: Protocol Buffers (Protobuf) Schema Definition',
        guide: 'Write .proto files defining strongly-typed service RPCs and messages. Understand field numbering, backwards compatibility rules, and binary serialization efficiency.',
      },
      {
        title: 'Topic 3: gRPC Client & Server Construction in Go',
        guide: 'Generate Go code using protoc. Implement gRPC servers, build typed clients with connection pooling, and handle gRPC status codes.',
      },
      {
        title: 'Topic 4: Structured Logging & Request Correlation IDs',
        guide: 'Emit structured JSON logs with log levels, timestamps, and service names. Propagate X-Correlation-ID across HTTP/gRPC boundaries to trace requests across microservices.',
      },
      {
        title: 'Topic 5: Health Probes & Graceful Shutdown',
        guide: 'Implement /healthz/live (process alive) and /healthz/ready (dependencies healthy) endpoints. Handle SIGTERM signals to finish inflight requests before exiting.',
      },
    ],
    description: 'Service boundaries, Protocol Buffers / gRPC vs REST, structured logging, and health checks.',
    whyItMatters: 'Mercari runs a large-scale Go microservices architecture.',
    requirementIds: ['mercari-microservices'],
    estimatedHours: 14,
    resources: [
      {
        title: 'gRPC Go Quick Start (Official Docs)',
        url: 'https://grpc.io/docs/languages/go/quickstart/',
        type: 'docs',
      },
      {
        title: 'gRPC Go Basics Tutorial (Official Docs)',
        url: 'https://grpc.io/docs/languages/go/basics/',
        type: 'docs',
      },
      {
        title: 'Protocol Buffers Tutorial: Go',
        url: 'https://protobuf.dev/getting-started/gotutorial/',
        type: 'docs',
      },
      {
        title: 'gRPC-Go Official Examples Repository',
        url: 'https://github.com/grpc/grpc-go/tree/master/examples',
        type: 'practice',
      },
      {
        title: 'Complete Golang and gRPC Microservices (Project Course)',
        url: 'https://youtu.be/o8FZ_rN26oo',
        type: 'video',
      },
    ],
    projects: [
      {
        title: 'Project 1: Split One Feature Into Two Talking Go Services (gRPC)',
        guide: 'Instead of one big server, split a small feature (like "notifications" or "auth") into a second Go program. Define the message format in a .proto file and let Service A call Service B using gRPC.',
      },
      {
        title: 'Project 2: Add Structured Logs & Health Check Endpoints',
        guide: 'Use Go’s built-in "log/slog" to print logs as JSON with a shared request_id so you can trace one user request across both services. Add a GET /healthz endpoint that returns 200 OK when the service is ready.',
      },
      {
        title: 'Project 3: Write a Short 1-Page Architecture Note (RFC)',
        guide: 'Before senior engineers build something, they write a short RFC (Request for Comments) explaining what they are building, why, and the downsides. Write a 1-page ARCHITECTURE.md explaining why you split the service.',
      },
    ],
  },

  {
    id: 'product-shipping',
    title: 'Product Engineering & Shipping',
    kind: 'main',
    track: 'mercari',
    targets: ['M'],
    section: 'Mercari Focus',
    order: 30,
    level: 'intermediate',
    tasks: [
      {
        title: 'Topic 1: MVP Scoping & Ruthless Prioritization',
        guide: 'Define the minimum feature set needed to solve the core user problem. Eliminate vanity features and focus on delivering a functional, delightful end-to-end user loop.',
      },
      {
        title: 'Topic 2: Production Deployment with Custom Domain & HTTPS',
        guide: 'Deploy your web application to production (Vercel/Render) connected to a real custom domain with HTTPS enabled and DNS records configured properly.',
      },
      {
        title: 'Topic 3: Error Tracking & Production Observability',
        guide: 'Integrate client error logging and monitor server errors. Ensure errors are captured with stack traces and user context so bugs can be reproduced and resolved quickly.',
      },
      {
        title: 'Topic 4: User Feedback Loops & Iterative Shipping',
        guide: 'Put your live project in front of real users, gather feedback, and ship improvements in small, continuous updates with clear release notes.',
      },
      {
        title: 'Topic 5: AI-Assisted Engineering Workflow & Defense',
        guide: 'Leverage AI tools for boilerplate and unit test generation, but maintain complete conceptual mastery and defend every architectural decision and line of code yourself.',
      },
    ],
    description: 'Scoping MVPs, user feedback loops, metrics, and deploying polished apps for real users.',
    whyItMatters: 'Mercari looks for engineers with real product-building experience.',
    requirementIds: ['mercari-product'],
    estimatedHours: 12,
    resources: [
      {
        title: 'Mercari Engineering Blog',
        url: 'https://engineering.mercari.com/en/blog/',
        type: 'article',
      },
      {
        title: 'Y Combinator Library: How to Plan an MVP (Michael Seibel)',
        url: 'https://www.ycombinator.com/library/6f-how-to-plan-an-mvp',
        type: 'video',
      },
      {
        title: 'PostHog Blog: What is a Product Engineer?',
        url: 'https://posthog.com/blog/what-is-a-product-engineer',
        type: 'article',
      },
      {
        title: 'Y Combinator Startup School (Free Curriculum)',
        url: 'https://www.startupschool.org/',
        type: 'course',
      },
    ],
    projects: [
      {
        title: 'Project 1: Launch a Real App & Get 5+ People to Use It',
        guide: 'Put one of your projects online (Vercel, GitHub Pages, or AWS) and share it with 5+ classmates or friends. Watch where they get confused or stuck.',
      },
      {
        title: 'Project 2: Ship an Improvement Based on Real User Feedback',
        guide: 'Pick the top 1–2 complaints or bugs your users found, fix them, and deploy an update. Being able to say "Users struggled with X, so I changed Y and saw Z" is huge for Mercari’s Product Experience requirement.',
      },
      {
        title: 'Project 3: Write a Short "How I Used AI Tools" Note',
        guide: 'Mercari asks for concrete results from AI coding tools. Write down 2–3 real examples where AI helped you (e.g., generating test cases or scaffolding boilerplate) AND how you caught bugs or verified the code with tests.',
      },
    ],
  },

  {
    id: 'ai-dev-workflow',
    title: 'AI-Assisted Engineering Results',
    kind: 'subtopic',
    track: 'mercari',
    targets: ['M'],
    section: 'Mercari Focus',
    parentId: 'product-shipping',
    side: 'left',
    order: 1,
    description: 'Documenting concrete velocity/quality gains using AI coding tools with rigorous review & tests.',
    whyItMatters: 'Mercari specifically asks about results achieved using AI tools.',
    requirementIds: ['mercari-ai'],
    estimatedHours: 4,
    resources: [
      {
        title: 'Claude Code Best Practices (Anthropic Docs)',
        url: 'https://code.claude.com/docs/en/best-practices',
        type: 'docs',
      },
      {
        title: 'Exploring Generative AI in Software Development (Martin Fowler)',
        url: 'https://martinfowler.com/articles/exploring-gen-ai/',
        type: 'article',
      },
      {
        title: 'AI Coding Best Practices for Modern Development (GitHub)',
        url: 'https://github.com/kurdin/ai-coding-best-practices-for-modern-development',
        type: 'docs',
      },
      {
        title: 'Structured AI-Assisted Development Workflow Template (GitHub)',
        url: 'https://github.com/kliewerdaniel/workflow',
        type: 'practice',
      },
    ],
  },

  {
    id: 'english-japanese-comm',
    title: 'Technical Communication (EN B2+ / JP)',
    kind: 'optional',
    track: 'mercari',
    targets: ['M'],
    section: 'Mercari Focus',
    parentId: 'product-shipping',
    side: 'right',
    order: 1,
    description: 'Writing clear RFCs, PR descriptions, and practicing behavioral/technical explanations.',
    whyItMatters: 'Meets Mercari’s B2 English or Japanese communication requirement.',
    requirementIds: ['mercari-language'],
    estimatedHours: 10,
    resources: [
      {
        title: 'Google Technical Writing Courses for Developers',
        url: 'https://developers.google.com/tech-writing',
        type: 'course',
      },
      {
        title: 'Scaling Engineering Teams via Writing Things Down (RFCs)',
        url: 'https://blog.pragmaticengineer.com/scaling-engineering-teams-via-writing-things-down-rfcs',
        type: 'article',
      },
      {
        title: 'Essential Japanese for Software Engineers (Japan Dev)',
        url: 'https://japan-dev.com/blog/japanese-for-software-engineers',
        type: 'article',
      },
      {
        title: 'Tae Kim\'s Guide to Learning Japanese',
        url: 'https://www.guidetojapanese.org/learn/',
        type: 'course',
      },
      {
        title: 'Write the Docs: Documentation Guide',
        url: 'https://www.writethedocs.org/guide/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'linux-shell-permissions',
    title: 'Shell, Pipes & File Permissions',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Foundations',
    parentId: 'linux-terminal',
    side: 'left',
    order: 2,
    description: 'Bash redirection, grep/sed/awk, chmod/chown, symlinks, and PATH.',
    whyItMatters: 'Core daily Unix fluency tested in both internships.',
    requirementIds: ['hennge-linux', 'mercari-linux'],
    estimatedHours: 5,
    resources: [
      {
        title: 'MIT Missing Semester: Shell Tools & Scripting',
        url: 'https://missing.csail.mit.edu/2020/shell-tools/',
        type: 'course',
      },
      {
        title: 'ExplainShell',
        url: 'https://explainshell.com/',
        type: 'practice',
      },
    ],
  },

  {
    id: 'linux-processes-ssh',
    title: 'Processes, SSH Keys & Tmux',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Foundations',
    parentId: 'linux-terminal',
    side: 'right',
    order: 1,
    description: 'ps/htop/kill, systemd services, SSH key auth, port forwarding, and tmux.',
    whyItMatters: 'Essential for debugging remote servers and containers.',
    requirementIds: ['hennge-linux', 'mercari-linux'],
    estimatedHours: 4,
    resources: [
      {
        title: 'Linux Journey: Processes',
        url: 'https://linuxjourney.com/lesson/monitor-processes-ps-command',
        type: 'docs',
      },
    ],
  },

  {
    id: 'git-branching-rebase',
    title: 'Branching, Rebasing & Conflicts',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Foundations',
    parentId: 'git-github',
    side: 'left',
    order: 1,
    description: 'Feature branches, interactive rebase, cherry-pick, and resolving merge conflicts.',
    whyItMatters: 'Keeps team PR histories clean and reviewable.',
    requirementIds: ['mercari-git'],
    estimatedHours: 4,
    resources: [
      {
        title: 'Learn Git Branching',
        url: 'https://learngitbranching.js.org/',
        type: 'practice',
      },
    ],
  },

  {
    id: 'git-pr-reviews',
    title: 'PRs, Commits & Code Review',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Foundations',
    parentId: 'git-github',
    side: 'right',
    order: 1,
    description: 'Atomic commits, writing clear PR descriptions, and giving constructive review feedback.',
    whyItMatters: 'Mercari explicitly evaluates Git team workflow.',
    requirementIds: ['mercari-git', 'hennge-oss'],
    estimatedHours: 3,
    resources: [
      {
        title: 'Google Engineering Practices: Code Review',
        url: 'https://google.github.io/eng-practices/review/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'git-bisect-hooks',
    title: 'Git Bisect & Pre-commit Hooks',
    kind: 'optional',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Foundations',
    parentId: 'git-github',
    side: 'right',
    order: 2,
    description: 'Binary-searching regressions with git bisect and automating lint checks.',
    whyItMatters: 'Saves hours when tracking down subtle bugs.',
    requirementIds: ['mercari-git'],
    estimatedHours: 2,
    resources: [
      {
        title: 'Git Docs: git-bisect',
        url: 'https://git-scm.com/docs/git-bisect',
        type: 'docs',
      },
    ],
  },

  {
    id: 'go-syntax-types',
    title: 'Structs, Interfaces & Errors',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'go-lang',
    side: 'left',
    order: 1,
    description: 'Slices, maps, pointers, implicit interfaces, errors.Is/As, and idiomatic Go.',
    whyItMatters: 'Foundation for writing clean backend Go services.',
    requirementIds: ['hennge-stack', 'mercari-backend-frontend'],
    estimatedHours: 14,
    resources: [
      {
        title: 'Go by Example',
        url: 'https://gobyexample.com/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'go-http-stdlib',
    title: 'net/http, JSON & Middleware',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'go-lang',
    side: 'left',
    order: 2,
    description: 'Go 1.22+ ServeMux routing, encoding/json, middleware chains, and graceful shutdown.',
    whyItMatters: 'Lets you build production-ready Go APIs without heavy frameworks.',
    requirementIds: ['hennge-stack', 'mercari-backend-frontend'],
    estimatedHours: 10,
    resources: [
      {
        title: 'Go Docs: Writing Web Applications',
        url: 'https://go.dev/doc/articles/wiki/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'go-profiling-pprof',
    title: 'Race Detector & pprof',
    kind: 'optional',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'go-lang',
    side: 'right',
    order: 2,
    description: 'Catching data races with `go test -race` and profiling CPU/heap with pprof.',
    whyItMatters: 'Shows senior-level backend debugging habits.',
    requirementIds: ['mercari-backend-frontend'],
    estimatedHours: 4,
    resources: [
      {
        title: 'Go Blog: Profiling Go Programs',
        url: 'https://go.dev/blog/pprof',
        type: 'article',
      },
    ],
  },

  {
    id: 'ts-type-system',
    title: 'Unions, Narrowing & Generics',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'typescript',
    side: 'left',
    order: 1,
    description: 'Discriminated unions, type guards, generic constraints, and Partial/Pick/Omit.',
    whyItMatters: 'Prevents entire classes of runtime UI bugs.',
    requirementIds: ['hennge-stack', 'mercari-backend-frontend'],
    estimatedHours: 9,
    resources: [
      {
        title: 'TypeScript Handbook: Narrowing',
        url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html',
        type: 'docs',
      },
    ],
  },

  {
    id: 'ts-async-api',
    title: 'Strict Mode & Typed API Payloads',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'typescript',
    side: 'right',
    order: 1,
    description: 'Typing fetch responses, error boundaries, and runtime validation with Zod.',
    whyItMatters: 'Keeps frontend-backend contracts safe end-to-end.',
    requirementIds: ['hennge-stack', 'hennge-fullstack'],
    estimatedHours: 6,
    resources: [
      {
        title: 'Zod Documentation',
        url: 'https://zod.dev/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'react-hooks-state',
    title: 'Hooks, Forms & State Design',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'react',
    side: 'left',
    order: 1,
    description: 'useState, useEffect pitfalls, custom hooks, lifting state, and controlled forms.',
    whyItMatters: 'Core building blocks for interactive React apps.',
    requirementIds: ['hennge-stack', 'mercari-backend-frontend'],
    estimatedHours: 12,
    resources: [
      {
        title: 'React Docs: Managing State',
        url: 'https://react.dev/learn/managing-state',
        type: 'docs',
      },
    ],
  },

  {
    id: 'react-routing-fetching',
    title: 'Routing & Data Fetching',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'react',
    side: 'right',
    order: 1,
    description: 'Client-side routing, loading/error states, caching, and optimistic UI updates.',
    whyItMatters: 'Essential for real full-stack product interfaces.',
    requirementIds: ['hennge-fullstack', 'mercari-product'],
    estimatedHours: 10,
    resources: [
      {
        title: 'TanStack Query Docs',
        url: 'https://tanstack.com/query/latest/docs/framework/react/overview',
        type: 'docs',
      },
    ],
  },

  {
    id: 'react-a11y-perf',
    title: 'Accessibility & Render Perf',
    kind: 'optional',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'react',
    side: 'right',
    order: 2,
    description: 'Semantic HTML, keyboard navigation, ARIA, and avoiding unnecessary re-renders.',
    whyItMatters: 'Separates polished product UIs from quick prototypes.',
    requirementIds: ['mercari-product'],
    estimatedHours: 5,
    resources: [
      {
        title: 'web.dev: Learn Accessibility',
        url: 'https://web.dev/learn/accessibility',
        type: 'course',
      },
    ],
  },

  {
    id: 'sql-schema-joins',
    title: 'Schema Design & Joins',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'sql-postgres',
    side: 'left',
    order: 1,
    description: 'Normalization, foreign keys, INNER/LEFT JOINs, GROUP BY, and CTEs.',
    whyItMatters: 'Core RDBMS fluency required by Mercari and full-stack apps.',
    requirementIds: ['mercari-sql', 'hennge-fullstack'],
    estimatedHours: 8,
    resources: [
      {
        title: 'SQLBolt Interactive',
        url: 'https://sqlbolt.com/',
        type: 'practice',
      },
    ],
  },

  {
    id: 'sql-indexes-explain',
    title: 'Indexes & EXPLAIN ANALYZE',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'sql-postgres',
    side: 'right',
    order: 1,
    description: 'B-Tree & composite indexes, query plans, and eliminating N+1 queries.',
    whyItMatters: 'Key skill for scaling database-backed APIs.',
    requirementIds: ['mercari-sql'],
    estimatedHours: 6,
    resources: [
      {
        title: 'Use The Index, Luke!',
        url: 'https://use-the-index-luke.com/',
        type: 'article',
      },
    ],
  },

  {
    id: 'sql-transactions-migrations',
    title: 'Transactions (ACID) & Migrations',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'sql-postgres',
    side: 'left',
    order: 2,
    description: 'BEGIN/COMMIT/ROLLBACK, isolation levels, and versioned SQL migrations.',
    whyItMatters: 'Prevents data corruption in concurrent backends.',
    requirementIds: ['mercari-sql', 'hennge-fullstack'],
    estimatedHours: 6,
    resources: [
      {
        title: 'PostgreSQL Tutorial: Transactions',
        url: 'https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-transaction/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'rest-design-validation',
    title: 'API Design, Pagination & Errors',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'rest-apis',
    side: 'left',
    order: 1,
    description: 'Consistent JSON error shapes, HTTP status codes, cursor pagination, and input validation.',
    whyItMatters: 'Makes APIs predictable and easy for frontends to consume.',
    requirementIds: ['hennge-fullstack', 'mercari-microservices'],
    estimatedHours: 6,
    resources: [
      {
        title: 'MDN: HTTP Response Status Codes',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
        type: 'docs',
      },
    ],
  },

  {
    id: 'rest-auth-security',
    title: 'Sessions, JWT, OAuth2 & CORS',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'rest-apis',
    side: 'right',
    order: 1,
    description: 'Password hashing (bcrypt/argon2), HTTP-only cookies vs JWT, OAuth2 flows, and CORS.',
    whyItMatters: 'HENNGE is a cloud security company—auth fundamentals matter.',
    requirementIds: ['hennge-stack', 'hennge-fullstack'],
    estimatedHours: 8,
    resources: [
      {
        title: 'OAuth 2.0 Simplified',
        url: 'https://oauth.net/2/',
        type: 'article',
      },
    ],
  },

  {
    id: 'testing-go-unit',
    title: 'Table-Driven Go Tests & Mocks',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'testing',
    side: 'left',
    order: 1,
    description: 't.Run subtests, interface-based test doubles, and httptest for handlers.',
    whyItMatters: 'Standard Go testing pattern at Mercari and HENNGE.',
    requirementIds: ['mercari-testing', 'mercari-backend-frontend'],
    estimatedHours: 6,
    resources: [
      {
        title: 'Dave Cheney: Prefer Table-Driven Tests',
        url: 'https://dave.cheney.net/2019/05/07/prefer-table-driven-tests',
        type: 'article',
      },
    ],
  },

  {
    id: 'testing-frontend-rtl',
    title: 'Vitest & React Testing Library',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'testing',
    side: 'right',
    order: 1,
    description: 'Unit testing pure logic with Vitest and user-centric UI tests with RTL.',
    whyItMatters: 'Ensures frontend flows work reliably.',
    requirementIds: ['mercari-testing'],
    estimatedHours: 6,
    resources: [
      {
        title: 'React Testing Library Intro',
        url: 'https://testing-library.com/docs/react-testing-library/intro/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'testing-integration-db',
    title: 'DB Integration Tests',
    kind: 'optional',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'testing',
    side: 'left',
    order: 2,
    description: 'Running real Postgres tests in CI or with Testcontainers.',
    whyItMatters: 'Catches SQL bugs that mocks hide.',
    requirementIds: ['mercari-testing', 'mercari-sql'],
    estimatedHours: 4,
    resources: [
      {
        title: 'Testcontainers for Go',
        url: 'https://golang.testcontainers.org/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'docker-images-multistage',
    title: 'Dockerfiles & Multi-Stage Builds',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Cloud & DevOps',
    parentId: 'docker',
    side: 'left',
    order: 1,
    description: 'Layer caching, .dockerignore, and compiling tiny Go/static images.',
    whyItMatters: 'Keeps container builds fast and production images small.',
    requirementIds: ['hennge-docker'],
    estimatedHours: 5,
    resources: [
      {
        title: 'Docker Docs: Multi-Stage Builds',
        url: 'https://docs.docker.com/build/building/multi-stage/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'docker-compose-networks',
    title: 'Docker Compose & Volumes',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Cloud & DevOps',
    parentId: 'docker',
    side: 'right',
    order: 1,
    description: 'Wiring API + Postgres + frontend services locally with healthchecks and volumes.',
    whyItMatters: 'One-command local setup for reviewers and teammates.',
    requirementIds: ['hennge-docker', 'mercari-cloud'],
    estimatedHours: 5,
    resources: [
      {
        title: 'Docker Compose Overview',
        url: 'https://docs.docker.com/compose/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'aws-iam-vpc',
    title: 'IAM Least Privilege & VPC',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Cloud & DevOps',
    parentId: 'aws-cloud',
    side: 'left',
    order: 1,
    description: 'IAM roles/policies, security groups, public vs private subnets, and billing alerts.',
    whyItMatters: 'Foundational cloud security and networking.',
    requirementIds: ['hennge-aws', 'mercari-cloud'],
    estimatedHours: 6,
    resources: [
      {
        title: 'AWS IAM Documentation',
        url: 'https://docs.aws.amazon.com/iam/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'aws-compute-storage',
    title: 'EC2/ECS, S3 & RDS Postgres',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Cloud & DevOps',
    parentId: 'aws-cloud',
    side: 'right',
    order: 1,
    description: 'Deploying a containerized API + managed Postgres + static assets on S3.',
    whyItMatters: 'Proves real cloud deployment experience.',
    requirementIds: ['hennge-aws', 'mercari-cloud'],
    estimatedHours: 10,
    resources: [
      {
        title: 'Amazon S3 User Guide',
        url: 'https://docs.aws.amazon.com/s3/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'cicd-pr-checks',
    title: 'PR Lint, Typecheck & Test',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Cloud & DevOps',
    parentId: 'cicd-pipelines',
    side: 'left',
    order: 1,
    description: 'Running go test, vitest, and linters automatically on every pull request.',
    whyItMatters: 'Prevents broken main branches in team workflows.',
    requirementIds: ['hennge-cicd-iac', 'mercari-testing'],
    estimatedHours: 3,
    resources: [
      {
        title: 'GitHub Actions Quickstart',
        url: 'https://docs.github.com/en/actions/quickstart',
        type: 'docs',
      },
    ],
  },

  {
    id: 'cicd-build-deploy',
    title: 'Container Build & Auto-Deploy',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Cloud & DevOps',
    parentId: 'cicd-pipelines',
    side: 'right',
    order: 1,
    description: 'Building/tagging Docker images and deploying on merge to main.',
    whyItMatters: 'Completes the automated delivery loop.',
    requirementIds: ['hennge-cicd-iac'],
    estimatedHours: 3,
    resources: [
      {
        title: 'GitHub Skills (Interactive)',
        url: 'https://skills.github.com',
        type: 'practice',
      },
    ],
  },

  {
    id: 'oss-reading-repos',
    title: 'Finding Issues & Reproducing Bugs',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Applications',
    parentId: 'oss-contribution',
    side: 'left',
    order: 1,
    description: 'Navigating unfamiliar repos, setting up dev environments, and writing minimal repros.',
    whyItMatters: 'Most of real-world engineering is reading existing code.',
    requirementIds: ['hennge-oss', 'mercari-oss'],
    estimatedHours: 7,
    resources: [
      {
        title: 'Good First Issues',
        url: 'https://goodfirstissues.com/',
        type: 'practice',
      },
    ],
  },

  {
    id: 'oss-pr-etiquette',
    title: 'Clean PRs & Maintainer Feedback',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Applications',
    parentId: 'oss-contribution',
    side: 'right',
    order: 1,
    description: 'Following CONTRIBUTING.md, scoping small PRs, and iterating on review comments.',
    whyItMatters: 'Demonstrates readiness for international engineering teams.',
    requirementIds: ['hennge-oss', 'mercari-oss'],
    estimatedHours: 8,
    resources: [
      {
        title: 'How to Contribute to Open Source',
        url: 'https://opensource.guide/how-to-contribute/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'dsa-core-patterns',
    title: 'Arrays, Maps & Two Pointers',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Applications',
    parentId: 'coding-challenges',
    side: 'left',
    order: 1,
    description: 'Hash maps, sliding window, prefix sums, sorting, and Big-O analysis.',
    whyItMatters: 'Covers the majority of internship screening questions.',
    requirementIds: ['mercari-backend-frontend'],
    estimatedHours: 18,
    resources: [
      {
        title: 'NeetCode Roadmap',
        url: 'https://neetcode.io/roadmap',
        type: 'practice',
      },
    ],
  },

  {
    id: 'dsa-trees-graphs',
    title: 'Trees, BFS/DFS & Graphs',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Applications',
    parentId: 'coding-challenges',
    side: 'right',
    order: 1,
    description: 'Binary trees, recursion, BFS/DFS traversal, topological sort, and basic DP.',
    whyItMatters: 'Common in Mercari technical rounds.',
    requirementIds: ['mercari-backend-frontend'],
    estimatedHours: 22,
    resources: [
      {
        title: 'Tech Interview Handbook: Algorithms',
        url: 'https://www.techinterviewhandbook.org/algorithms/study-cheatsheet/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'career-resume-bullets',
    title: '1-Page Tech CV & Impact Bullets',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Applications',
    parentId: 'cv-cover-letter',
    side: 'left',
    order: 1,
    description: 'Action + tech + measurable outcome bullets, clean layout, and live project links.',
    whyItMatters: 'Gets your application past initial CV screening.',
    requirementIds: ['hennge-year', 'hennge-japan'],
    estimatedHours: 4,
    resources: [
      {
        title: 'Tech Interview Handbook: Resume',
        url: 'https://www.techinterviewhandbook.org/resume/',
        type: 'article',
      },
    ],
  },

  {
    id: 'career-behavioral-star',
    title: 'STAR Stories & Japan Motivation',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Applications',
    parentId: 'cv-cover-letter',
    side: 'right',
    order: 1,
    description: 'Preparing 4-5 STAR stories (debugging, teamwork, ownership) and clear Tokyo motivation.',
    whyItMatters: 'Crucial for both HENNGE and Mercari final interviews.',
    requirementIds: ['hennge-japan', 'mercari-language'],
    estimatedHours: 4,
    resources: [
      {
        title: 'Tech Interview Handbook: Behavioral',
        url: 'https://www.techinterviewhandbook.org/behavioral-interview/',
        type: 'article',
      },
    ],
  },

  {
    id: 'dist-consistency-cap',
    title: 'CAP, Idempotency & Retries',
    kind: 'subtopic',
    track: 'hennge',
    targets: ['H'],
    section: 'HENNGE Focus',
    parentId: 'distributed-systems',
    side: 'left',
    order: 1,
    description: 'Consistency vs availability tradeoffs, idempotency keys, and exponential backoff.',
    whyItMatters: 'Core distributed systems reasoning for HENNGE.',
    requirementIds: ['hennge-distributed'],
    estimatedHours: 6,
    resources: [
      {
        title: 'Amazon Builders\' Library: Timeouts & Retries',
        url: 'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/',
        type: 'article',
      },
    ],
  },

  {
    id: 'dist-queues-caching',
    title: 'Message Queues & Redis Cache',
    kind: 'subtopic',
    track: 'hennge',
    targets: ['H'],
    section: 'HENNGE Focus',
    parentId: 'distributed-systems',
    side: 'left',
    order: 2,
    description: 'Async job queues, pub/sub, cache-aside pattern, and rate limiting.',
    whyItMatters: 'Practical building blocks for scalable full-stack apps.',
    requirementIds: ['hennge-distributed'],
    estimatedHours: 6,
    resources: [
      {
        title: 'System Design Primer',
        url: 'https://github.com/donnemartin/system-design-primer',
        type: 'docs',
      },
    ],
  },

  {
    id: 'hennge-gip-challenge',
    title: 'HENNGE GIP Admission Challenge',
    kind: 'subtopic',
    track: 'hennge',
    targets: ['H'],
    section: 'HENNGE Focus',
    parentId: 'japan-career-prep',
    side: 'left',
    order: 1,
    description: 'Practicing clean CLI/HTTP coding tasks, TOTP/auth concepts, and following specs strictly.',
    whyItMatters: 'HENNGE requires passing their admission challenge before interviews.',
    requirementIds: ['hennge-stack', 'hennge-japan'],
    estimatedHours: 6,
    resources: [
      {
        title: 'HENNGE GIP Official Page',
        url: 'https://hennge.com/global/gip/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'hennge-tokyo-culture',
    title: 'Tokyo Engineering & GIP Essays',
    kind: 'subtopic',
    track: 'hennge',
    targets: ['H'],
    section: 'HENNGE Focus',
    parentId: 'japan-career-prep',
    side: 'right',
    order: 1,
    description: 'Reading past GIP intern blogs and articulating why you want to work in Japan.',
    whyItMatters: 'Directly addresses HENNGE’s Japan career interest criterion.',
    requirementIds: ['hennge-japan'],
    estimatedHours: 3,
    resources: [
      {
        title: 'HENNGE Medium Blog',
        url: 'https://medium.com/henngeblog',
        type: 'article',
      },
    ],
  },

  {
    id: 'micro-grpc-protobuf',
    title: 'Protobuf & gRPC Contracts',
    kind: 'subtopic',
    track: 'mercari',
    targets: ['M'],
    section: 'Mercari Focus',
    parentId: 'microservices-arch',
    side: 'left',
    order: 1,
    description: 'Defining .proto schemas, backward compatibility, and unary RPCs in Go.',
    whyItMatters: 'Mercari uses Go + gRPC extensively across microservices.',
    requirementIds: ['mercari-microservices'],
    estimatedHours: 8,
    resources: [
      {
        title: 'Protocol Buffers Go Tutorial',
        url: 'https://protobuf.dev/getting-started/gotutorial/',
        type: 'docs',
      },
    ],
  },

  {
    id: 'micro-observability',
    title: 'Structured Logs & Health Checks',
    kind: 'subtopic',
    track: 'mercari',
    targets: ['M'],
    section: 'Mercari Focus',
    parentId: 'microservices-arch',
    side: 'right',
    order: 1,
    description: 'slog/JSON logging, request IDs, /healthz endpoints, and basic Prometheus metrics.',
    whyItMatters: 'Essential for debugging distributed microservices.',
    requirementIds: ['mercari-microservices'],
    estimatedHours: 6,
    resources: [
      {
        title: 'Go Blog: Structured Logging with slog',
        url: 'https://go.dev/blog/slog',
        type: 'article',
      },
    ],
  },

  {
    id: 'product-mvp-metrics',
    title: 'MVP Scoping & User Feedback',
    kind: 'subtopic',
    track: 'mercari',
    targets: ['M'],
    section: 'Mercari Focus',
    parentId: 'product-shipping',
    side: 'left',
    order: 2,
    description: 'Shipping small end-to-end features quickly, measuring usage, and iterating.',
    whyItMatters: 'Demonstrates product-minded engineering for Mercari.',
    requirementIds: ['mercari-product'],
    estimatedHours: 6,
    resources: [
      {
        title: 'Mercari Engineering Blog',
        url: 'https://engineering.mercari.com/en/blog/',
        type: 'article',
      },
    ],
  },

  {
    id: 'dynamodb-nosql',
    title: 'Amazon DynamoDB & NoSQL Modeling',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'sql-postgres',
    side: 'right',
    order: 4,
    level: 'intermediate',
    tasks: [
      {
        title: 'Topic 1: Key-Value & Document Model vs Relational SQL',
        guide: 'Understand how NoSQL databases store items without relational schema enforcement. Learn why horizontal partitioning enables predictable single-digit millisecond latency at any scale.',
      },
      {
        title: 'Topic 2: Partition Key (PK) & Sort Key (SK) Fundamentals',
        guide: 'Learn how DynamoDB hashes the Partition Key (Hash) to assign items to storage partitions, and uses Sort Keys (Range) for B-tree range queries within a single partition.',
      },
      {
        title: 'Topic 3: Single-Table Design & Entity Overloading',
        guide: 'Master Single-Table design where multiple entity types (Users, Orders, Items) live in one table using composite string keys (e.g. PK: USER#123, SK: METADATA or ORDER#456).',
      },
      {
        title: 'Topic 4: Global Secondary Indexes (GSI) & Access Patterns',
        guide: 'Create GSIs with different partition and sort keys to satisfy alternative access patterns (e.g. look up user by email instead of ID). Understand read/write capacity costs of GSIs.',
      },
      {
        title: 'Topic 5: Query vs Scan Performance & Pagination',
        guide: 'Never use Scan in production. Use Query with KeyConditionExpression to fetch items efficiently, and implement pagination using the returned LastEvaluatedKey.',
      },
      {
        title: 'Topic 6: Local Development with DynamoDB Local & AWS SDK',
        guide: 'Run DynamoDB Local inside Docker for zero-cost offline development. Use the AWS SDK in Go or Python to perform PutItem, GetItem, and Query operations with typed structs.',
      },
    ],
    projects: [
      {
        title: 'Project 1: Design an E-Commerce Single-Table DynamoDB Schema',
        guide: 'Model Users, Orders, OrderItems, and Payments in a single DynamoDB table. Document all access patterns in a spreadsheet showing exact PK, SK, and GSI query parameters.',
      },
      {
        title: 'Project 2: Spin Up DynamoDB Local in Docker & Write Go/Python CRUD Helpers',
        guide: 'Run amazon/dynamodb-local via Docker Compose. Write a Go or Python client with helper functions to insert and query items, handling pagination with LastEvaluatedKey.',
      },
    ],
    description: 'Key-value and document store principles vs Relational SQL, Partition Key & Sort Key modeling, Single-Table design patterns, GSIs/LSIs, and DynamoDB Local development.',
    whyItMatters: 'HENNGE\'s core database system. Mastering single-table design demonstrates advanced backend capability without database connection pool exhaustion.',
    requirementIds: ['hennge-aws', 'hennge-fullstack', 'mercari-sql'],
    estimatedHours: 14,
    resources: [
      {
        title: 'The DynamoDB Book (Alex DeBrie)',
        url: 'https://www.dynamodbbook.com/',
        type: 'docs',
      },
      {
        title: 'Amazon DynamoDB Developer Guide',
        url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html',
        type: 'docs',
      },
      {
        title: 'AWS DynamoDB Deep Dive (Rick Houlihan / AWS re:Invent)',
        url: 'https://www.youtube.com/watch?v=HaEPXo15jPB',
        type: 'video',
      },
      {
        title: 'DynamoDB Local Docker Guide',
        url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.html',
        type: 'docs',
      },
    ],
  },

  {
    id: 'python-fastapi',
    title: 'Python Backend & FastAPI',
    kind: 'subtopic',
    track: 'shared',
    targets: ['H', 'M'],
    section: 'Languages & Data',
    parentId: 'rest-apis',
    side: 'right',
    order: 4,
    level: 'intermediate',
    tasks: [
      {
        title: 'Topic 1: Modern Python Typing & Pydantic V2 Schemas',
        guide: 'Use Python type hints (str, int, list[T], Optional[T]). Build robust input validation models and response serialization schemas using Pydantic V2 BaseModel.',
      },
      {
        title: 'Topic 2: Asynchronous Programming (async def, await, ASGI)',
        guide: 'Understand the Python asyncio event loop and ASGI architecture. Learn when to use "async def" for non-blocking I/O vs standard "def" for CPU-bound tasks.',
      },
      {
        title: 'Topic 3: FastAPI Routing, Parameters & Response Models',
        guide: 'Define APIRouter modules. Handle path parameters, query parameters, request bodies, and enforce clean output serialization using response_model.',
      },
      {
        title: 'Topic 4: FastAPI Dependency Injection System (Depends)',
        guide: 'Master FastAPI\'s Depends() system to inject database sessions, configuration objects, and authentication credentials cleanly across endpoints.',
      },
      {
        title: 'Topic 5: Password Hashing & JWT Authentication Workflows',
        guide: 'Implement user registration and login endpoints. Hash passwords using passlib with bcrypt and issue signed JWT access tokens with expiration claims.',
      },
      {
        title: 'Topic 6: Automated Testing with pytest & httpx.AsyncClient',
        guide: 'Write automated API tests using pytest and httpx.AsyncClient. Test auth endpoints, invalid payload rejection (422 Unprocessable Entity), and database fixtures.',
      },
    ],
    projects: [
      {
        title: 'Project 1: Build a Modular FastAPI Microservice with Pydantic V2',
        guide: 'Create a clean FastAPI application with modular routers, Pydantic V2 validation models, and automated Swagger/OpenAPI documentation at /docs.',
      },
      {
        title: 'Project 2: Implement JWT Auth Dependency & Pytest Test Suite',
        guide: 'Implement an auth dependency that extracts the Bearer token, validates the signature, and returns the current user object. Write 10+ pytest tests verifying auth workflows.',
      },
    ],
    description: 'Modern asynchronous Python backend engineering with FastAPI, Pydantic V2 data validation schemas, Dependency Injection, JWT security, and pytest.',
    whyItMatters: 'HENNGE requires Python or Go for full-stack candidates. FastAPI is the modern standard for high-performance Python microservices.',
    requirementIds: ['hennge-stack', 'hennge-fullstack'],
    estimatedHours: 12,
    resources: [
      {
        title: 'FastAPI Official Documentation & Tutorial',
        url: 'https://fastapi.tiangolo.com/tutorial/',
        type: 'docs',
      },
      {
        title: 'Pydantic V2 Documentation',
        url: 'https://docs.pydantic.dev/latest/',
        type: 'docs',
      },
      {
        title: 'FastAPI Full Course for Beginners (freeCodeCamp)',
        url: 'https://www.youtube.com/watch?v=0sOvCWFmrtA',
        type: 'video',
      },
      {
        title: 'Test-Driven Development with FastAPI and Docker',
        url: 'https://testdriven.io/courses/tdd-fastapi-docker/',
        type: 'course',
      },
    ],
  },
];
