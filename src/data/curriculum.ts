/**
 * Cybersecurity Learning Platform - Curriculum Data
 * 
 * Structure follows the specification in prompt.txt:
 * Domain -> Tool -> Module -> Lesson -> Session -> Assessment
 * 
 * Each domain has tools with curated curricula.
 * Lessons contain sections A-I as specified:
 * A. Learning Objectives, B. Theory, C. Tool Overview,
 * D. Practical Demonstration, E. Independent Practice,
 * F. Verification, G. Common Mistakes, H. Knowledge Review,
 * I. Notes
 */

// Domain data model
export type Domain = {
  id: string
  title: string
  description: string
  color: string // CSS variable for domain coloring
  icon?: string
  colorScheme: 'dark' | 'light'
  estimatedDuration: string // e.g., "80 hours"
  prerequisites: string[]
  skillsCovered: string[]
  tools: Tool[]
  order: number
}

export type Tool = {
  id: string
  name: string
  description: string
  domainId: string
  category: string // e.g., "Analysis", "Monitoring", "Assessment"
  color?: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Professional'
  estimatedSessions: number
  modules: Module[]
  order: number
}

export type Module = {
  id: string
  title: string
  description: string
  lessons: Lesson[]
  order?: number
}

export type Lesson = {
  id: string
  title: string
  moduleId: string
  toolId: string
  level: 'Level 1 — Beginner' | 'Level 2 — Intermediate' | 'Level 3 — Advanced' | 'Level 4 — Professional Application'
  durationMinutes: number // 60, 75, or 90
  // Section A: Learning Objectives
  objectives: string[]
  // Section B: Theory
  theory: string
  // Section C: Tool Overview
  toolOverview: {
    whatItIs: string
    whyItExists: string
    problemsItSolves: string[]
    domainBelongsTo: string
    majorFeatures: string[]
    strengths: string[]
    limitations: string[]
    professionalUse: string
    comparisonWithSimilar: string
  }
  // Section D: Practical Demonstration
  practicalDemonstration: {
    type: 'synthetic' | 'local' | 'sample-data' | 'mock-scenario'
    steps: {
      step: number
      title: string
      description: string
      purpose: string
    }[]
    expectedObservations: string[]
  }
  // Section E: Independent Practice
  independentPractice: {
    task: string
    hints: string[]
    // Do NOT provide complete solution
  }
  // Section F: Verification
  verification: {
    criteria: string[]
    howToCheck: string
  }
  // Section G: Common Mistakes
  commonMistakes: {
    mistake: string
    whyItOccurs: string
    howToAvoid: string
  }[]
  // Section H: Knowledge Review
  knowledgeReview: {
    questions: string[]
    answers: string[]
  }
  // Section I: Notes
  notesPrompt: string
  // Session metadata
  sessionDuration: '60' | '75' | '90'
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
}

export type Session = {
  id: string
  lessonId: string
  sessionNumber: number
  title: string
  duration: '60' | '75' | '90'
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  learningObjectives: string[]
  activities: {
    type: 'objective' | 'concept' | 'exploration' | 'guided' | 'independent' | 'review'
    title: string
    durationMinutes: number
    description: string
  }[]
  completionStatus: 'not-started' | 'in-progress' | 'completed'
  completedAt: string | null
  notes: string
  timerStarted: boolean
  timerPaused: boolean
  studyTimeSeconds: number
}

export type Progress = {
  domainProgress: number // 0-100
  toolProgress: number // 0-100
  lessonProgress: number // 0-100
  sessionCompletion: Record<string, boolean> // sessionId -> completed
  toolMastery: boolean
  assessmentStatus: 'not-started' | 'in-progress' | 'pending' | 'passed' | 'failed'
  assessmentAttempts: number
  totalStudyTimeSeconds: number
  lastStudiedAt: string | null
  streakDays: number
}

// ============================================================
// DOMAIN DATA -- 12 Domains
// ============================================================

// Domain 01: Security Fundamentals & Linux
export const domain01: Domain = {
  id: 'domain-01',
  title: 'Security Fundamentals & Linux',
  description: 'Foundational cybersecurity concepts and Linux system administration skills essential for security operations. Learn the command-line tools, user management, permissions, and security-relevant system investigation techniques that form the basis of all cybersecurity work.',
  color: 'var(--color-domain-01)',
  icon: 'Shield',
  colorScheme: 'dark',
  estimatedDuration: '40 hours',
  prerequisites: ['Basic Linux fundamentals', 'Command-line usage'],
  skillsCovered: [
    'Linux terminal proficiency',
    'User and group management',
    'File permissions (chmod/chown)',
    'Process and service management',
    'System log analysis',
    'Command-line text processing',
    'Data encoding/decoding',
    'Hash concepts and file integrity',
    'Security indicators understanding',
    'Basic system investigation'
  ],
  tools: [],
  order: 1,
}

// Domain 02: Network Security & Traffic Analysis
export const domain02: Domain = {
  id: 'domain-02',
  title: 'Network Security & Traffic Analysis',
  description: 'Master network traffic analysis and monitoring using industry-standard tools. Learn to capture, analyze, and interpret network traffic to identify security incidents, understand protocol behavior, and implement network security controls.',
  color: 'var(--color-domain-02)',
  colorScheme: 'dark',
  estimatedDuration: '60 hours',
  prerequisites: ['TCP/IP fundamentals', 'Network protocols'],
  skillsCovered: [
    'Packet analysis fundamentals',
    'Capture concepts (Wireshark, tcpdump)',
    'TCP/UDP traffic interpretation',
    'DNS traffic analysis',
    'HTTP/HTTPS traffic analysis',
    'TLS fundamentals',
    'Network conversations and flow analysis',
    'Network monitoring',
    'IDS/IPS concepts',
    'Firewall policies and rule interpretation',
    'Network segmentation',
    'Abnormal traffic pattern identification',
    'Alert interpretation',
    'Investigation findings documentation'
  ],
  tools: [],
  order: 2,
}

// Domain 03: SOC & Blue Team
export const domain03: Domain = {
  id: 'domain-03',
  title: 'SOC & Blue Team',
  description: 'Operate in a Security Operations Center environment using SIEM platforms and monitoring tools. Learn SOC workflows, event monitoring, log analysis, alert triage, incident escalation, and MITRE ATT&CK mapping for threat hunting and incident response.',
  color: 'var(--color-domain-03)',
  colorScheme: 'dark',
  estimatedDuration: '70 hours',
  prerequisites: ['Log analysis fundamentals', 'Basic networking'],
  skillsCovered: [
    'SOC operations and workflow',
    'Security event monitoring',
    'Log sources and origins',
    'Event analysis and correlation',
    'SIEM architecture and operation',
    'Log ingestion and normalization',
    'Alert triage and prioritization',
    'Event correlation and filtering',
    'False positive management',
    'Incident escalation procedures',
    'Incident documentation',
    'MITRE ATT&CK mapping',
    'Threat hunting methodology',
    'Professional SOC report writing'
  ],
  tools: [],
  order: 3,
}

// Domain 04: Web Application Security
export const domain04: Domain = {
  id: 'domain-04',
  title: 'Web Application Security',
  description: 'Understand web application architecture and security testing using industry tools. Learn to identify common vulnerabilities, analyze HTTP requests and responses, test authentication and authorization, and implement security fixes. All practical activities are limited to intentionally vulnerable educational environments.',
  color: 'var(--color-domain-04)',
  colorScheme: 'dark',
  estimatedDuration: '55 hours',
  prerequisites: ['HTTP fundamentals', 'Basic web technologies'],
  skillsCovered: [
    'Web application architecture',
    'HTTP request/response analysis',
    'Browser Developer Tools',
    'Cookies and session management',
    'Authentication and authorization',
    'Security headers',
    'CORS configuration',
    'JWT structure and security',
    'API security testing',
    'OWASP Top 10 concepts',
    'Vulnerability identification and documentation',
    'Security remediation and verification',
    'Intentional lab environments only'
  ],
  tools: [],
  order: 4,
}

// Domain 05: Vulnerability Management
export const domain05: Domain = {
  id: 'domain-05',
  title: 'Vulnerability Management',
  description: 'Master the vulnerability management lifecycle from scanning to remediation and reporting. Learn to conduct vulnerability scans, analyze results, assign CVSS scores, perform risk assessment, and manage remediation workflows.',
  color: 'var(--color-domain-05)',
  colorScheme: 'dark',
  estimatedDuration: '50 hours',
  prerequisites: ['Basic networking', 'Operating systems'],
  skillsCovered: [
    'Vulnerability management lifecycle',
    'Asset inventory',
    'Vulnerability scanning concepts',
    'Understanding scan results',
    'CVE research and analysis',
    'CVSS scoring',
    'Risk assessment',
    'False-positive validation',
    'Vulnerability prioritization',
    'Remediation planning',
    'Patch management',
    'Reassessment and verification',
    'Vulnerability reporting'
  ],
  tools: [],
  order: 5,
}

// Domain 06: Digital Forensics & Incident Response
export const domain06: Domain = {
  id: 'domain-06',
  title: 'Digital Forensics & Incident Response',
  description: 'Execute forensic evidence collection, preservation, and analysis using industry-standard tools. Learn digital forensic principles, evidence handling, chain of custody, disk investigation, timeline creation, log correlation, and incident reporting using synthetic educational datasets.',
  color: 'var(--color-domain-06)',
  colorScheme: 'dark',
  estimatedDuration: '65 hours',
  prerequisites: ['Basic command-line skills', 'Understanding of log files'],
  skillsCovered: [
    'Digital forensic principles',
    'Evidence preservation and collection',
    'Chain of custody procedures',
    'File metadata analysis',
    'Disk image concepts and handling',
    'Filesystem investigation',
    'Timeline creation and analysis',
    'Log correlation and analysis',
    'Memory forensics concepts',
    'Incident investigation workflow',
    'Report writing',
    'Evidence integrity verification',
    'Synthetic evidence datasets only'
  ],
  tools: [],
  order: 6,
}

// Domain 07: Threat Intelligence
export const domain07: Domain = {
  id: 'domain-07',
  title: 'Threat Intelligence',
  description: 'Analyze threat intelligence using platforms and databases to identify indicators of compromise, track threat actors, and produce intelligence reports. Learn the intelligence lifecycle, IOC analysis, and reputable sources for threat validation and reporting.',
  color: 'var(--color-domain-07)',
  colorScheme: 'dark',
  estimatedDuration: '45 hours',
  prerequisites: ['Basic cybersecurity knowledge'],
  skillsCovered: [
    'Threat Intelligence fundamentals',
    'Intelligence lifecycle',
    'Indicators of Compromise (IOCs)',
    'IP address analysis',
    'Domain analysis',
    'File hash examination',
    'Reputation analysis',
    'Threat intelligence enrichment',
    'TTPs analysis',
    'Threat actor terminology',
    'MITRE ATT&CK integration',
    'Indicator confidence assessment',
    'Information validation',
    'Threat intelligence reporting'
  ],
  tools: [],
  order: 7,
}

// Domain 08: Endpoint Security
export const domain08: Domain = {
  id: 'domain-08',
  title: 'Endpoint Security',
  description: 'Monitor and secure endpoints using security agents, event logs, and monitoring tools. Learn endpoint telemetry, process monitoring, Windows event analysis, Linux auditd, file integrity monitoring, and security baseline implementation.',
  color: 'var(--color-domain-08)',
  colorScheme: 'dark',
  estimatedDuration: '45 hours',
  prerequisites: ['Windows and Linux fundamentals'],
  skillsCovered: [
    'Endpoint security concepts',
    'Endpoint telemetry collection',
    'Process monitoring and analysis',
    'Windows event log analysis',
    'Linux auditd analysis',
    'File integrity monitoring',
    'Security baselines',
    'Endpoint hardening',
    'Suspicious activity detection',
    'Endpoint investigation',
    'Detection and prevention concepts'
  ],
  tools: [],
  order: 8,
}

// Domain 09: Identity & Access Management (IAM)
export const domain09: Domain = {
  id: 'domain-09',
  title: 'Identity & Access Management (IAM)',
  description: 'Understand identity and access management fundamentals including authentication, authorization, and access control. Learn about Active Directory, LDAP, OAuth 2.0, OpenID Connect, MFA, and RBAC implementation and auditing.',
  color: 'var(--color-domain-09)',
  colorScheme: 'dark',
  estimatedDuration: '50 hours',
  prerequisites: ['Basic understanding of user authentication'],
  skillsCovered: [
    'Identity fundamentals',
    'Authentication vs authorization',
    'User lifecycle management',
    'Groups and roles',
    'RBAC (Role-Based Access Control)',
    'Least privilege principle',
    'LDAP fundamentals',
    'Active Directory architecture',
    'SSO (Single Sign-On)',
    'MFA (Multi-Factor Authentication)',
    'OAuth 2.0 concepts',
    'OpenID Connect',
    'Identity security',
    'Access auditing'
  ],
  tools: [],
  order: 9,
}

// Domain 10: Cryptography & Data Security
export const domain10: Domain = {
  id: 'domain-10',
  title: 'Cryptography & Data Security',
  description: 'Master cryptographic fundamentals and data protection techniques. Learn encryption vs hashing, symmetric and asymmetric cryptography, PKI, digital signatures, TLS, and protection of data at rest and in transit.',
  color: 'var(--color-domain-10)',
  colorScheme: 'dark',
  estimatedDuration: '55 hours',
  prerequisites: ['Basic programming concepts'],
  skillsCovered: [
    'Cryptographic fundamentals',
    'Encryption vs hashing',
    'Symmetric cryptography',
    'Asymmetric cryptography',
    'Public and private keys',
    'Hash functions',
    'Digital signatures',
    'Certificates and PKI',
    'TLS/SSL',
    'Password security',
    'Data-at-rest protection',
    'Data-in-transit protection'
  ],
  tools: [],
  order: 10,
}

// Domain 11: Cloud Security & DevSecOps
export const domain11: Domain = {
  id: 'domain-11',
  title: 'Cloud Security & DevSecOps',
  description: 'Secure cloud configurations, containers, and CI/CD pipelines. Learn cloud security fundamentals, IaC security, container scanning, dependency vulnerabilities, secrets management, and security checks integrated into development workflows.',
  color: 'var(--color-domain-11)',
  colorScheme: 'dark',
  estimatedDuration: '60 hours',
  prerequisites: ['Basic cloud concepts', 'Docker fundamentals'],
  skillsCovered: [
    'Cloud security fundamentals',
    'Shared Responsibility Model',
    'Cloud IAM',
    'Cloud misconfiguration concepts',
    'Security posture assessment',
    'Container security',
    'Image scanning',
    'Dependency vulnerability scanning',
    'Secrets management',
    'Infrastructure as Code security',
    'Security checks in CI/CD',
    'Security reports and remediation',
    'Local containers and mock environments'
  ],
  tools: [],
  order: 11,
}

// Domain 12: Security Automation & Scripting
export const domain12: Domain = {
  id: 'domain-12',
  title: 'Security Automation & Scripting',
  description: 'Automate security tasks using Python, Bash, and PowerShell. Learn to parse logs, process JSON, automate repetitive analysis, generate security reports, and write maintainable scripts with proper error handling and documentation.',
  color: 'var(--color-domain-12)',
  colorScheme: 'dark',
  estimatedDuration: '40 hours',
  prerequisites: ['Basic programming knowledge'],
  skillsCovered: [
    'Security automation fundamentals',
    'Log parsing',
    'JSON processing',
    'Automating repetitive analysis',
    'File integrity verification',
    'Security report generation',
    'Data enrichment workflows',
    'Writing maintainable scripts',
    'Error handling',
    'Documentation',
    'Git-based project tracking'
  ],
  tools: [],
  order: 12,
}

// ============================================================
// TOOL DATA -- Populate domains with tools
// ============================================================

// Domain 01 Tools
domain01.tools = [
  {
    id: 'tool-01-01',
    name: 'Linux Terminal',
    description: 'Master the Linux command-line interface for security-relevant operations. Learn navigation, file management, process management, and permission handling essential for all cybersecurity work.',
    domainId: 'domain-01',
    category: 'Fundamentals',
    color: '#3b82f6',
    difficulty: 'Beginner',
    estimatedSessions: 5,
    modules: [
      {
        id: 'module-01-01',
        title: 'Security Workflow Fundamentals',
        description: 'Introduction to security-oriented terminal usage.',
        lessons: [
          {
            id: 'lesson-01-01-01',
            title: 'Security Workflow Fundamentals',
            moduleId: 'module-01-01',
            toolId: 'tool-01-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Understand the role of the Linux terminal in cybersecurity operations.',
              'Navigate the filesystem confidently using absolute and relative paths.',
              'Distinguish between different path types and when to use each.',
              'Basic security-relevant terminal etiquette and safety.',
            ],
            theory: 'The Linux terminal is the primary interface for system administration and security analysis in Linux environments. Mastery of the terminal is essential for incident response, forensic analysis, and daily administration tasks. The shell interprets user commands and interacts with the kernel. Security professionals use the terminal for log analysis, file integrity checks, process monitoring, and countless other tasks. Understanding the terminal is foundational to all cybersecurity work.',
            toolOverview: {
              whatItIs: 'The Linux command-line interface (CLI), also known as the shell or terminal, is a text-based interface for interacting with the operating system.',
              whyItExists: 'Provides efficient, scriptable control over the system without requiring a graphical interface. Essential for remote servers, headless systems, and automation.',
              problemsItSolves: ['Slow graphical interface for administration', 'Inability to automate system tasks', 'Limited access on headless systems'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Command execution', 'Pipe and redirection support', 'Tab completion', 'Shell scripting', 'Hundreds of built-in utilities'],
              strengths: ['Power and flexibility', 'Scriptability', 'Remote capabilities', 'Industry standard'],
              limitations: ['Steep learning curve', 'Risk of catastrophic commands if misused', 'No undo function'],
              professionalUse: 'Daily system administration, incident response, forensic analysis, automation of repetitive tasks, server management.',
              comparisonWithSimilar: 'Windows CMD and PowerShell serve similar purposes but with different syntax and capabilities. Linux terminal is the standard in most cloud and server environments.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Open the terminal',
                  description: 'Launch your terminal emulator.',
                  purpose: 'Familiarize yourself with the terminal interface.',
                },
                {
                  step: 2,
                  title: 'Check your location',
                  description: 'Run `pwd` to print the working directory.',
                  purpose: 'Understand where you are in the filesystem.',
                },
                {
                  step: 3,
                  title: 'List directory contents',
                  description: 'Run `ls` to see files in the current directory.',
                  purpose: 'Learn basic directory traversal.',
                },
                {
                  step: 4,
                  title: 'Navigate to home directory',
                  description: 'Run `cd` without arguments or `cd ~`.',
                  purpose: 'Practice returning home.',
                },
              ],
              expectedObservations: [
                'The terminal prompt shows your username and host.',
                'The `pwd` command outputs your full path.',
                'The `ls` command lists files and directories.',
              ],
            },
            independentPractice: {
              task: 'Open your terminal and navigate to your home directory. Use `pwd` to confirm your location, then use `ls` to list the contents. Try using `cd /tmp` to navigate to /tmp, then use `cd` to return home.',
              hints: [
                'If you get "permission denied", you may not have access.',
                'The `~` shortcut always refers to your home directory.',
              ],
            },
            verification: {
              criteria: [
                'You can successfully run `pwd` and interpret the output.',
                'You can successfully run `ls` and see file listings.',
                'You can navigate to your home directory and back.',
              ],
              howToCheck: 'Verify your location with `pwd`. List files with `ls`. Compare your results with a partner or instructor.',
            },
            commonMistakes: [
              {
                mistake: 'Confusing relative and absolute paths.',
                whyItOccurs: 'Beginners often try to use relative paths without being in the expected directory.',
                howToAvoid: 'Always use `pwd` to confirm your location before using relative paths. When in doubt, use absolute paths starting with `/`.',
              },
              {
                mistake: 'Forgetting that `cd` without arguments returns to home.',
                whyItOccurs: 'New users may not know this shortcut and waste time typing the full home path.',
                howToAvoid: 'Remember that `cd` or `cd ~` always returns to your home directory.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What does the `pwd` command do?',
                'How do you return to your home directory?',
                'What is the difference between a relative and absolute path?',
              ],
              answers: [
                '`pwd` prints the absolute path of the current working directory.',
                '`cd` or `cd ~` returns to your home directory.',
                'Relative paths are based on your current location; absolute paths start from the root `/`.',
              ],
            },
            notesPrompt: 'Document any terminal shortcuts or concepts you want to remember. What commands did you find most useful today?',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-01-01-02',
            title: 'User and Group Management',
            moduleId: 'module-01-01',
            toolId: 'tool-01-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Manage users and groups on a Linux system.',
              'Understand the Linux permission system (read, write, execute).',
              'Use `su` and `sudo` securely.',
            ],
            theory: 'Linux organizes users into groups to manage permissions. Every file has an owner and a group, with three permission bits: read (r), write (w), and execute (x). The `su` command switches user context, while `sudo` runs commands as the superuser (root) with elevated privileges. Understanding the difference and using these tools correctly is critical for system security.',
            toolOverview: {
              whatItIs: 'User and group management is the process of creating, modifying, and removing user accounts and groups on a Linux system.',
              whyItExists: 'Allows administrators to control who can access what resources on the system, implementing the principle of least privilege.',
              problemsItSolves: ['Preventing unauthorized access', 'Organizing users by function or department', 'Implementing security policies'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['User creation and deletion', 'Group management', 'Permission modification with chmod', 'Switching user context with su and sudo'],
              strengths: ['Fine-grained access control', 'Implementation of least privilege', 'Audit trail of changes'],
              limitations: ['Risk of locking yourself out', 'Complex permission model for beginners', 'Misconfiguration can expose sensitive data'],
              professionalUse: 'System administration, security hardening, user onboarding/offboarding, compliance with organizational policies.',
              comparisonWithSimilar: 'Windows uses User Account Control (UAC) and Local Users and Groups snap-in. Linux\'s model is more granular and scriptable.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create a new user',
                  description: 'Run `sudo useradd newuser`.',
                  purpose: 'Learn to create user accounts.',
                },
                {
                  step: 2,
                  title: 'Set the user password',
                  description: 'Run `sudo passwd newuser`.',
                  purpose: 'Learn to set a password for the new user.',
                },
                {
                  step: 3,
                  title: 'Create a group and add the user',
                  description: 'Run `sudo groupadd developers` and `sudo usermod -aG developers newuser`.',
                  purpose: 'Learn group management.',
                },
              ],
              expectedObservations: [
                'The user account is created and can be seen in /etc/passwd.',
                'The password is set (note: characters won\'t be visible as you type).',
                'The user is added to the group successfully.',
              ],
            },
            independentPractice: {
              task: 'Create a new user called "analyst", set a password, create a group called "sec-team", and add the analyst user to the sec-team group.',
              hints: [
                'Use `id analyst` to verify the user exists and check their groups.',
                'Passwords are not echoed when typing.',
              ],
            },
            verification: {
              criteria: [
                'The user "analyst" exists in /etc/passwd.',
                'The user "analyst" is a member of the group "sec-team".',
                'The password has been set (verify with `su - analyst`).',
              ],
              howToCheck: 'Run `id analyst` to display user ID and group membership. Try switching to the user with `su - analyst`.',
            },
            commonMistakes: [
              {
                mistake: 'Using `useradd` without setting a password, then wondering why the user can\'t log in.',
                whyItOccurs: 'By default, `useradd` creates an account without a password.',
                howToAvoid: 'Always set a password with `sudo passwd username` after creating a user.',
              },
              {
                mistake: 'Running `sudo rm -rf /` or other dangerous commands without understanding the consequences.',
                whyItOccurs: 'The superuser has unrestricted access; destructive commands can wipe the system.',
                howToAvoid: 'Always double-check commands before pressing Enter when using sudo. Consider using `sudo !!` to repeat the previous command safely.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the difference between `su` and `sudo`?',
                'What are the three permission bits (read, write, execute)?',
                'How do you create a new user and group?',
              ],
              answers: [
                '`su` switches to another user context; `sudo` runs a command as the superuser.',
                'Read (r), write (w), execute (x).',
                '`sudo useradd username` creates a user; `sudo groupadd groupname` creates a group; `sudo usermod -aG groupname username` adds a user to a group.',
              ],
            },
            notesPrompt: 'Document any user management commands you want to remember. Note the difference between su and sudo for your future reference.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-01-01-03',
            title: 'Process and Service Management',
            moduleId: 'module-01-01',
            toolId: 'tool-01-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'View and manage running processes.',
              'Understand the difference between daemons and regular processes.',
              'Use signals to terminate processes.',
            ],
            theory: 'The Linux kernel schedules all processes for execution. A daemon is a background service that runs continuously, often waiting for events or requests. Regular processes are interactive sessions or scripts. Each process has a unique PID (Process ID). Signals are software interrupts sent to processes; common ones include SIGTERM (request termination) and SIGKILL (force termination).',
            toolOverview: {
              whatItIs: 'Process and service management involves viewing, analyzing, and controlling running processes and system daemons.',
              whyItExists: 'Allows administrators to monitor system resources, troubleshoot performance issues, and terminate problematic processes.',
              problemsItSolves: ['High CPU or memory usage by a process', 'A frozen application that needs to be closed', 'Services that fail to start or stop'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Process listing with ps', 'Service management with systemctl', 'Sending signals with kill', 'Viewing process resources'],
              strengths: ['Full system visibility', 'Ability to terminate problematic processes', 'Integration with system initialization'],
              limitations: ['Risk of terminating critical system processes', 'Complex output from ps can be overwhelming', 'Requires knowledge of PIDs and signal names'],
              professionalUse: 'System administration, performance tuning, incident response, terminating malware or runaway processes.',
              comparisonWithSimilar: 'Windows uses Task Manager and services.msc. Linux\'s model is more scriptable and remote-capable.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'List running processes',
                  description: 'Run `ps aux` to see all processes.',
                  purpose: 'Learn to view process information.',
                },
                {
                  step: 2,
                  title: 'Find a runaway process',
                  description: 'Look for a process with high CPU or memory usage in the output.',
                  purpose: 'Identify which process to terminate.',
                },
                {
                  step: 3,
                  title: 'Terminate the process',
                  description: 'Run `kill <PID>` where PID is the process ID.',
                  purpose: 'Learn to terminate a process gracefully.',
                },
              ],
              expectedObservations: [
                'The `ps aux` output shows PID, CPU%, MEM%, and the command name.',
                'You can identify which process is using the most resources.',
                'The `kill` command sends a default SIGTERM signal.',
              ],
            },
            independentPractice: {
              task: 'Find the process using the most CPU with `ps aux | sort -rnk %cpu | head -5`. Choose one PID and terminate it with `kill <PID>`. Verify it is no longer running with `ps aux | grep <command_name>`.',
              hints: [
                'The `%cpu` column shows CPU usage percentage.',
                'Use `grep` to filter the ps output for a specific command.',
              ],
            },
            verification: {
              criteria: [
                'You can list running processes with `ps aux`.',
                'You can identify a process with high resource usage.',
                'You can terminate a process with `kill <PID>` and verify it is stopped.',
              ],
              howToCheck: 'Run `ps aux` and look for high CPU usage. Terminate the process and run `ps aux` again to confirm it is gone.',
            },
            commonMistakes: [
              {
                mistake: 'Using `kill -9` (SIGKILL) without first trying `kill` (SIGTERM).',
                whyItOccurs: 'SIGKILL cannot be caught or ignored by the process, potentially leaving resources in an inconsistent state.',
                howToAvoid: 'Always try `kill <PID>` first. If the process doesn\'t terminate, then use `kill -9 <PID>` as a last resort.',
              },
              {
                mistake: 'Killing the wrong process by guessing the PID.',
                whyItOccurs: 'Multiple processes may have similar names; killing the wrong one can cause data loss or system instability.',
                howToAvoid: 'Always verify the process name and PID before killing. Use `ps aux | grep <name>` to confirm.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the difference between SIGTERM and SIGKILL?',
                'How do you find a process\' PID?',
                'What does `ps aux` display?',
              ],
              answers: [
                'SIGTERM requests termination gracefully; SIGKILL forces immediate termination.',
                'The PID is the third column in `ps aux` output, or use `pgrep <name>`.',
                'PID, USER, %CPU, %MEM, VSZ, RSS, TTY, STAT, START, TIME, COMMAND.',
            ],
            },
            notesPrompt: 'Document the signals you learned about and when to use each. Note any processes you had to terminate during your work today.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-01-01-04',
            title: 'System Log Analysis with journalctl',
            moduleId: 'module-01-01',
            toolId: 'tool-01-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Use journalctl to view and filter system logs.',
              'Identify security-relevant events in the logs.',
              'Understand the journal structure and persistent logging.',
            ],
            theory: 'The systemd journal is a centralized logging system introduced in systemd. It collects messages from the kernel, init systems, and service logs. Persistent logging stores journals in /var/log/journal for survival across reboots. Security-relevant events include failed logins, privilege escalation attempts, and system changes.',
            toolOverview: {
              whatItIs: 'journalctl is the command-line tool for querying the systemd journal.',
              whyItExists: 'Provides a unified logging interface, replacing scattered log files in /var/log/. Supports filtering, searching, and persistent storage.',
              problemsItSolves: ['Difficulty finding relevant logs among many files', 'Logs lost after reboot if not persistent', 'Inconsistent log formats across services'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Filtering by priority or time', 'Searching for keywords', 'Persistent storage support', 'Integration with systemd services'],
              strengths: ['Unified logging', 'Powerful filtering', 'Persistent storage', 'Structured data support'],
              limitations: ['Can be overwhelming with large log volumes', 'Requires knowledge of journalctl syntax', 'Persistent logging must be configured'],
              professionalUse: 'Incident investigation, forensic analysis, monitoring for security events, compliance auditing.',
              comparisonWithSimilar: 'Windows uses Event Viewer. Linux\'s journalctl provides more powerful filtering and structured data.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'View recent logs',
                  description: 'Run `journalctl -b` to view boot logs.',
                  purpose: 'Learn to view boot-time logs.',
                },
                {
                  step: 2,
                  title: 'Filter by priority',
                  description: 'Run `journalctl -p err` to show only error-level messages.',
                  purpose: 'Learn to filter by priority.',
                },
                {
                  step: 3,
                  title: 'Search for a keyword',
                  description: 'Run `journalctl -k ssh` to find SSH-related entries.',
                  purpose: 'Learn to search for keywords.',
                },
              ],
              expectedObservations: [
                '`journalctl -b` shows logs from the last boot.',
                '`journalctl -p err` filters to only error-level messages (emerg, alert, crit, err).',
                '`journalctl -k ssh` filters by keyword in the message.',
              ],
            },
            independentPractice: {
              task: 'View the last 10 boot logs with `journalctl -b -n 10`. Then filter for error-level messages with `journalctl -p err`. Finally, search for "Failed" with `journalctl -k Failed`.',
              hints: [
                'Use `-n 10` to limit output to the last 10 entries.',
                'Priority levels: emerg=0, alert=1, crit=2, err=3, warning=4, notice=5, info=6, debug=7.',
              ],
            },
            verification: {
              criteria: [
                'You can view boot logs with `journalctl -b`.',
                'You can filter by priority with `journalctl -p`.',
                'You can search for keywords with `journalctl -k`.',
              ],
              howToCheck: 'Run the three commands and verify each produces the expected filtered output.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting that persistent logging must be enabled; logs may be lost after reboot.',
                whyItOccurs: 'By default, some systems do not persist journals across reboots.',
                howToAvoid: 'Check with `journalctl --vacuum-time=1s` and ensure /var/log/journal exists.',
              },
              {
                mistake: 'Using `-p err` when you want to see all messages; the filter excludes non-error priorities.',
                whyItOccurs: 'The `-p` flag filters to the specified priority and above; it does not show lower priorities.',
                howToAvoid: 'Use `-p err..7` to see errors and below, or use `-k` for keyword searches.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the difference between persistent and non-persistent logging?',
                'How do you filter logs by priority?',
                'How do you search for a keyword in the journal?',
              ],
              answers: [
                'Persistent logging stores journals on disk, surviving reboots. Non-persistent logging is memory-only.',
                'Use `journalctl -p priority` to filter by priority level.',
                'Use `journalctl -k keyword` to search for keywords in messages.',
              ],
            },
            notesPrompt: 'Document any security-relevant events you find in the logs. Note the command used and what you learned.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-01-01-05',
            title: 'Data Encoding and File Integrity',
            moduleId: 'module-01-01',
            toolId: 'tool-01-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Generate and verify checksums (SHA-256, MD5).',
              'Understand encoding schemes like Base64.',
              'Use tools to ensure file integrity.',
            ],
            theory: 'Hash functions like SHA-256 and MD5 generate a fixed-size hash value from data of any size. Any change to the data results in a completely different hash, making checksums ideal for detecting file modification. Base64 is an encoding scheme that represents binary data in an ASCII string format, useful for transmitting binary data over text-based protocols.',
            toolOverview: {
              whatItIs: 'Tools for generating and verifying checksums and encoding/decoding data.',
              whyItExists: 'Ensures file integrity, verifies downloaded files have not been tampered with, and enables encoding binary data for text-based transmission.',
              problemsItSolves: ['Verifying file integrity after download', 'Encoding binary data for email or text interfaces', 'Detecting unauthorized file modification'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['SHA-256 and MD5 hash generation', 'Base64 encoding and decoding', 'Checksum comparison'],
              strengths: ['Quick integrity verification', 'Widely supported', 'Detects any change to file content'],
              limitations: ['SHA-1 and MD5 are cryptographically broken and should not be used for security', 'Hashes provide integrity but not confidentiality', 'Different algorithms produce different-length hashes'],
              professionalUse: 'Integrity verification of downloads, forensic hash verification, encoding data for transmission, compliance with checksum requirements.',
              comparisonWithSimilar: 'Windows uses certutil for hash generation. Linux\'s sha256sum and md5sum are standard, open-source tools.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Generate a SHA-256 checksum',
                  description: 'Run `sha256sum filename`.',
                  purpose: 'Learn to generate a hash.',
                },
                {
                  step: 2,
                  title: 'Verify the checksum',
                  description: 'Compare the generated hash to a known value.',
                  purpose: 'Learn to verify file integrity.',
                },
                {
                  step: 3,
                  title: 'Encode with Base64',
                  description: 'Run `echo "text" | base64`.',
                  purpose: 'Learn to encode text to Base64.',
                },
                {
                  step: 4,
                  title: 'Decode Base64',
                  description: 'Run `echo "encoded_text" | base64 -d`.',
                  purpose: 'Learn to decode Base64 back to original text.',
                },
              ],
              expectedObservations: [
                '`sha256sum` outputs the hash value and filename.',
                'The hash changes if the file is modified, even slightly.',
                'Base64 encoding increases size by approximately 33%.',
                'Base64 decoding returns the original text.',
              ],
            },
            independentPractice: {
              task: 'Generate a SHA-256 checksum for a test file, then modify the file and generate a new checksum to observe the change. Then encode "Hello World" to Base64 and decode it back.',
              hints: [
                'Use `sha256sum` followed by the filename.',
                'Use `base64` to encode piped input and `base64 -d` to decode.',
              ],
            },
            verification: {
              criteria: [
                'You can generate a SHA-256 checksum with `sha256sum`.',
                'You can observe how the hash changes when the file is modified.',
                'You can encode and decode text with Base64.',
              ],
              howToCheck: 'Generate a checksum, modify the file, generate a new checksum, and compare. Encode and decode a sample text.',
            },
            commonMistakes: [
              {
                mistake: 'Using MD5 or SHA-1 for security-critical integrity checks.',
                whyItOccurs: 'MD5 and SHA-1 have known vulnerabilities that allow collision attacks.',
                howToAvoid: 'Use SHA-256 or higher for security-sensitive integrity checks.',
              },
              {
                mistake: 'Forgetting that Base64 is encoding, not encryption.',
                whyItOccurs: 'Base64 provides no confidentiality; it is simply a representation format.',
                howToAvoid: 'Remember that Base64 can be trivially decoded by anyone; use encryption for confidentiality.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the difference between SHA-256 and MD5?',
                'What does Base64 actually do?',
                'Why should you not use MD5 for security?',
              ],
              answers: [
                'SHA-256 is cryptographically secure; MD5 is vulnerable to collision attacks.',
                'Base64 is an encoding scheme that represents binary data as ASCII text; it provides no encryption or confidentiality.',
                'MD5 is vulnerable to collision attacks where two different inputs produce the same hash.',
              ],
            },
            notesPrompt: 'Document hash commands and their uses. Note when you would use SHA-256 vs MD5, and remember that Base64 is not encryption.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
        ],
      },
    ],
    order: 1,
  },
  {
    id: 'tool-01-02',
    name: 'Bash / Zsh',
    description: 'Learn shell scripting and interactive command execution. Master Bash and Zsh for automating security tasks, file analysis, and system administration.',
    domainId: 'domain-01',
    category: 'Fundamentals',
    color: '#8b5cf6',
    difficulty: 'Beginner',
    estimatedSessions: 5,
    modules: [
      {
        id: 'module-01-02-01',
        title: 'Shell Fundamentals',
        description: 'Introduction to the Bash/Zsh shell and basic command execution.',
        lessons: [
          {
            id: 'lesson-01-02-01',
            title: 'Shell Fundamentals',
            moduleId: 'module-01-02-01',
            toolId: 'tool-01-02',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Understand what a shell is and its role in cybersecurity.',
              'Execute basic commands with proper syntax.',
              'Navigate the filesystem using absolute and relative paths.',
            ],
            theory: 'The shell is a command-line interpreter that provides a user interface for the Linux operating system. It interprets user commands and executes them by the kernel. Bash (Bourne Again SHell) and Zsh (Z shell) are popular shells with extensive features for customization and productivity. Essential cybersecurity tasks such as log analysis, file manipulation, and system investigation rely heavily on shell commands.',
            toolOverview: {
              whatItIs: 'Bash and Zsh are Unix shells that provide a command-line interface for interacting with the operating system.',
              whyItExists: 'Provides a text-based interface for system administration, automation, and exploration. Essential for remote servers and headless systems.',
              problemsItSolves: ['Slow graphical interface for administration', 'Inability to automate system tasks', 'Limited access on headless systems'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Command execution', 'Pipe and redirection support', 'Tab completion', 'Shell scripting', 'Built-in utilities'],
              strengths: ['Power and flexibility', 'Scriptability', 'Remote capabilities', 'Large community and ecosystem'],
              limitations: ['Steep learning curve for beginners', 'Risk of catastrophic commands if misused', 'No undo function'],
              professionalUse: 'Daily system administration, incident response, forensic analysis, automation of repetitive tasks, server management.',
              comparisonWithSimilar: 'Windows CMD and PowerShell serve similar purposes but with different syntax and capabilities. Bash/Zsh is the standard in most Linux environments.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Open the terminal',
                  description: 'Launch your terminal emulator.',
                  purpose: 'Familiarize yourself with the terminal interface.',
                },
                {
                  step: 2,
                  title: 'Execute a basic command',
                  description: 'Run `ls -la` to list files with detailed information.',
                  purpose: 'Learn to execute commands and see output.',
                },
                {
                  step: 3,
                  title: 'Navigate directories',
                  description: 'Use `cd /etc` to change to the /etc directory, then `cd` to return home.',
                  purpose: 'Practice navigation with absolute and relative paths.',
                },
              ],
              expectedObservations: [
                'The terminal prompt responds to your commands.',
                'The `ls -la` output shows file details including permissions, owner, and size.',
                'The directory changes successfully.',
              ],
            },
            independentPractice: {
              task: 'Open your terminal and execute `ls -la` to list all files with details. Then navigate to /etc with `cd /etc`, list files, and return home with `cd`.',
              hints: [
                'The `-a` flag shows hidden files.',
                'The `-l` flag shows long format with details.',
              ],
            },
            verification: {
              criteria: [
                'You can execute `ls -la` and interpret the output.',
                'You can change directories with `cd`.',
                'You can return to your home directory.',
              ],
              howToCheck: 'Verify your location with `pwd` after navigation.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting to quote paths with spaces.',
                whyItOccurs: 'Unquoted paths with spaces cause the shell to interpret them as multiple arguments.',
                howToAvoid: 'Always quote paths that might contain spaces: `cd "/path/with spaces"`',
              },
              {
                mistake: 'Using `cd /etc/` (trailing slash) when not needed.',
                whyItOccurs: 'While often harmless, it can cause confusion about directory vs. file.',
                howToAvoid: 'Use `cd /etc` without trailing slash for directories.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of the shell in cybersecurity?',
                'How do you list files with detailed information?',
                'How do you navigate to a specific directory?',
              ],
              answers: [
                'The shell is the primary interface for system administration and analysis in Linux.',
                '`ls -la` lists all files with detailed information including permissions and ownership.',
                '`cd <directory>` changes to the specified directory; `cd` returns home.',
              ],
            },
            notesPrompt: 'Document any shell commands you want to remember. Note any differences you observe between Bash and Zsh features.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-01-02-02',
            title: 'Command Execution and Environment',
            moduleId: 'module-01-02-01',
            toolId: 'tool-01-02',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Execute commands with proper syntax.',
              'Understand environment variables like PATH and HOME.',
              'Use help resources like man and --help.',
            ],
            theory: 'Command execution in the shell involves searching the PATH variable for executable files. Environment variables like PATH, HOME, and USER configure the shell environment. The `man` command provides access to the manual pages for any command, and many commands support `--help` for a shorter overview.',
            toolOverview: {
              whatItIs: 'Understanding how the shell executes commands and configures the environment.',
              whyItExists: 'Allows users to find and run commands efficiently, and configure their working environment.',
              problemsItSolves: ['Command not found errors', 'Inability to customize the working environment', 'Lack of documentation access'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['PATH search path', 'Environment variable configuration', 'Access to manual pages', 'Command-specific help'],
              strengths: ['Efficient command location', 'Environment customization', 'Access to comprehensive documentation'],
              limitations: ['PATH misconfiguration can prevent command execution', 'Variable scope can be confusing', 'Manual pages can be extensive'],
              professionalUse: 'System administration, automation, ensuring scripts find required commands, environment setup for tools.',
              comparisonWithSimilar: 'Windows uses the System PATH and environment variables. Linux\'s model is more transparent and modifiable.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Run a command with full path',
                  description: 'Run `/bin/ls` to execute the ls command from its full path.',
                  purpose: 'Learn to execute commands using full paths.',
                },
                {
                  step: 2,
                  title: 'Check the PATH variable',
                  description: 'Run `echo $PATH` to see the search path for executables.',
                  purpose: 'Understand how the shell finds commands.',
                },
                {
                  step: 3,
                  title: 'Access help for a command',
                  description: 'Run `man ls` or `ls --help` to see the manual.',
                  purpose: 'Learn to access documentation.',
                },
              ],
              expectedObservations: [
                '`/bin/ls` executes the ls command from its full path.',
                '`echo $PATH` outputs the directories the shell searches for executables.',
                '`man ls` opens the manual page for ls, and `q` exits.',
              ],
            },
            independentPractice: {
              task: 'Run a command using its full path (/bin/ls), check your PATH variable with echo $PATH, and access the manual page for a command of your choice (e.g., `man cd` or `cd --help`).',
              hints: [
                'If a command is not found, it may not be in your PATH.',
                'Press `q` to exit the manual page.',
              ],
            },
            verification: {
              criteria: [
                'You can run a command using its full path.',
                'You can view your PATH variable.',
                'You can access the manual page for a command.',
              ],
              howToCheck: 'Run the three demonstrations and verify each works.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting that the shell searches PATH; commands not in PATH must use full paths.',
                whyItOccurs: 'If a command is not in any of the directories listed in PATH, the shell cannot find it.',
                howToAvoid: 'Either add the directory to PATH or use the full path to the command.',
              },
              {
                mistake: 'Misunderstanding that `echo $PATH` shows colon-separated directories.',
                whyItOccurs: 'Unfamiliarity with the output format leads to confusion.',
                howToAvoid: 'Remember that PATH is a list of directories separated by colons (:).',
              },
            ],
            knowledgeReview: {
              questions: [
                'How does the shell find commands?',
                'What does the PATH variable contain?',
                'How do you access the manual page for a command?',
              ],
              answers: [
                'The shell searches the directories listed in the PATH variable for executable files.',
                'The PATH variable contains a colon-separated list of directories where the shell looks for commands.',
                'Use `man <command>` for the manual page or `<command> --help` for a shorter overview.',
              ],
            },
            notesPrompt: 'Document your PATH configuration and any important environment variables. Note any commands that were not found and why.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-01-02-03',
            title: 'Basic Scripting',
            moduleId: 'module-01-02-01',
            toolId: 'tool-01-02',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Write simple bash scripts with shebang and basic control structures.',
              'Execute scripts and understand permission requirements.',
              'Use variables and basic input/output.',
            ],
            theory: 'Bash scripting allows automating sequences of commands. A script begins with a shebang (`#!/bin/bash`) that tells the system which interpreter to use. Control structures include if/else statements and loops. Variables store data, and read captures user input.',
            toolOverview: {
              whatItIs: 'Bash scripting is the art of writing sequences of commands in a file for automated execution.',
              whyItExists: 'Allows automation of repetitive tasks, reducing manual effort and ensuring consistency.',
              problemsItSolves: ['Repetitive manual tasks', 'Inconsistent execution of operations', 'Time-consuming system administration'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Shebang line', 'Variables', 'Control structures (if/else, loops)', 'Read-only input'],
              strengths: ['Automation capability', 'Reduced manual effort', 'Ensures consistency across executions'],
              limitations: ['Debugging can be challenging', 'Limited complex data structures', 'Not suitable for heavy computation'],
              professionalUse: 'Automation of system administration tasks, deployment scripts, security tool wrappers, scheduled jobs with cron.',
              comparisonWithSimilar: 'Windows uses batch files and PowerShell scripts. Bash scripts are platform-independent and standard on Linux systems.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create a script file',
                  description: 'Run `touch hello.sh` to create a new file.',
                  purpose: 'Learn to create a script file.',
                },
                {
                  step: 2,
                  title: 'Add shebang and content',
                  description: 'Run `echo \'#!/bin/bash\\necho "Hello, World!"\' > hello.sh`.',
                  purpose: 'Learn to write a script with shebang.',
                },
                {
                  step: 3,
                  title: 'Make the script executable',
                  description: 'Run `chmod +x hello.sh`.',
                  purpose: 'Learn to make the script executable.',
                },
                {
                  step: 4,
                  title: 'Execute the script',
                  description: 'Run `./hello.sh`.',
                  purpose: 'Learn to run the script.',
                },
              ],
              expectedObservations: [
                'The file hello.sh is created.',
                'The shebang line `#!/bin/bash` is added.',
                'The script is made executable with chmod+.',
                'The script outputs "Hello, World!" when run.',
              ],
            },
            independentPractice: {
              task: 'Create a script that takes a directory path as an argument and lists all files in that directory. Make it executable and run it with your home directory as the argument.',
              hints: [
                'Use `$1` to access the first argument.',
                'Use `ls -la` to list files.',
                'Use `chmod +x` to make the script executable.',
              ],
            },
            verification: {
              criteria: [
                'The script file is created with a shebang line.',
                'The script is executable (chmod +x).',
                'The script executes and lists files in the specified directory.',
              ],
              howToCheck: 'Create the script, make it executable, run it with a directory path, and verify the output.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting the shebang line, causing the script to not execute correctly.',
                whyItOccurs: 'Without the shebang, the system does not know which interpreter to use.',
                howToAvoid: 'Always include `#!/bin/bash` as the first line of the script.',
              },
              {
                mistake: 'Forgetting to make the script executable with chmod +x.',
                whyItOccurs: 'The system will not execute the script if it lacks execute permission.',
                howToAvoid: 'Always run `chmod +x scriptname` after creating a script.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of the shebang line?',
                'How do you make a script executable?',
                'How do you access command-line arguments in a script?',
              ],
              answers: [
                'The shebang line (`#!/bin/bash`) tells the system which interpreter to use.',
                'Run `chmod +x scriptname` to make the script executable.',
                'Use `$1`, `$2`, etc. to access command-line arguments.',
              ],
            },
            notesPrompt: 'Document any scripts you create. Note the purpose of the shebang line and how you use arguments.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-01-02-04',
            title: 'Automation of Security Tasks',
            moduleId: 'module-01-02-01',
            toolId: 'tool-01-02',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Automate repetitive security tasks with bash scripts.',
              'Use loops and conditionals for conditional execution.',
              'Schedule tasks with cron.',
            ],
            theory: 'Bash scripts can automate security tasks such as log monitoring, file backups, and system checks. Loops (for, while) allow repetitive execution, and conditionals (if/else) enable decision-making. Cron is a time-based job scheduler in Unix-like operating systems.',
            toolOverview: {
              whatItIs: 'Using bash scripts to automate security-related tasks.',
              whyItExists: 'Reduces manual effort, ensures consistency, and enables timely execution of security checks.',
              problemsItSolves: ['Repetitive log monitoring', 'Delayed system checks', 'Human error in repetitive tasks'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Loops (for, while)', 'Conditionals (if/else)', 'Cron job scheduling'],
              strengths: ['Task automation', 'Scheduled execution', 'Reduced human error'],
              limitations: ['Complex error handling can be difficult', 'Cron syntax can be cryptic', 'Scripts may require root privileges for certain tasks'],
              professionalUse: 'Security log monitoring and alerting, automated file backups, system health checks, scheduled vulnerability scanning.',
              comparisonWithSimilar: 'Windows uses Task Scheduler and PowerShell scripts. Linux\'s cron and bash scripting are platform-independent.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create a script that checks disk usage',
                  description: 'Write a script that runs `df -h` and outputs a message if usage exceeds 80%.',
                  purpose: 'Learn to create a conditional security script.',
                },
                {
                  step: 2,
                  title: 'Schedule the script with cron',
                  description: 'Run `crontab -e` and add a line to execute the script daily at 2 AM.',
                  purpose: 'Learn to schedule tasks with cron.',
                },
              ],
              expectedObservations: [
                'The script checks disk usage and outputs a message if over 80%.',
                'The cron job is saved and will execute at the specified time.',
              ],
            },
            independentPractice: {
              task: 'Create a script that monitors a log file for the word "ERROR" and outputs a message if found. Schedule it to run every 15 minutes using cron.',
              hints: [
                'Use `grep "ERROR" $1` to search for ERROR in a file argument.',
                'Use `crontab -e` and the format `*/15 * * * * <script_path>` for every 15 minutes.',
              ],
            },
            verification: {
              criteria: [
                'The script checks disk usage and outputs a message if over 80%.',
                'The cron job is scheduled correctly.',
                'The log monitoring script detects ERROR in the log file.',
              ],
              howToCheck: 'Run the disk usage script and verify the threshold message. Set up the cron job and verify the scheduling.',
            },
            commonMistakes: [
              {
                mistake: 'Incorrect cron syntax; minute hour day month weekday format is strict.',
                whyItOccurs: 'Cron has a specific format: `* * * * *` representing minute, hour, day of month, month, and day of week.',
                howToAvoid: 'Use ` man 5 cron` to read the cron manual, and double-check your syntax.',
              },
              {
                mistake: 'Forgot to redirect script output; cron jobs send output via email by default.',
                whyItOccurs: 'Cron jobs email the output (and errors) to the user account the cron job runs under.',
                howToAvoid: 'Redirect output in the cron job: `*/5 * * * * /path/to/script >> /path/to/log 2>&1`.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the cron format for running a job every 15 minutes?',
                'How do you redirect script output in cron?',
                'What are loops and conditionals in bash?',
              ],
              answers: [
                '`*/15 * * * *` runs every 15 minutes.',
                'Use `>> /path/to/log 2>&1` to redirect stdout and stderr to a log file.',
                'Loops (for, while) repeat execution; conditionals (if/else) enable decision-making.',
            ],
            },
            notesPrompt: 'Document any cron jobs you create. Note the schedule format and any output redirection you configure.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-01-02-05',
            title: 'Advanced Features: Error Handling and Debugging',
            moduleId: 'module-01-02-01',
            toolId: 'tool-01-02',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Handle errors in bash scripts using exit codes and set -e.',
              'Use trap for signal handling and cleanup.',
              'Apply basic debugging techniques with set -x.',
            ],
            theory: 'Error handling in bash scripts involves checking exit codes (0 = success, non-zero = failure) and using set -e to exit on error. The trap command allows cleanup code to run when the script exits, regardless of how it exits. Debugging with set -x outputs each command before execution, helpful for identifying issues.',
            toolOverview: {
              whatItIs: 'Advanced bash features for error handling and debugging.',
              whyItExists: 'Improves script reliability and makes it easier to identify and fix issues.',
              problemsItSolves: ['Scripts failing silently', 'Difficulty identifying where scripts fail', 'Resources not cleaned up on errors'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Error checking with exit codes', 'set -e (exit on error)', 'trap for cleanup', 'set -x (debugging)'],
              strengths: ['Script reliability', 'Automatic cleanup on exit', 'Easier debugging'],
              limitations: ['Complex error scenarios can still be challenging', 'set -e can have unexpected behavior in some cases', 'trap requires careful implementation'],
              professionalUse: 'Robust script development, ensuring cleanup of temporary files, debugging complex scripts.',
              comparisonWithSimilar: 'Python offers more sophisticated error handling, but bash\'s model is lightweight and integrated into the shell.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create a script with error handling',
                  description: 'Write a script that uses set -e and exits if a command fails.',
                  purpose: 'Learn to use set -e for error handling.',
                },
                {
                  step: 2,
                  title: 'Add trap for cleanup',
                  description: 'Add `trap "rm -f temp.txt" EXIT` to clean up temporary files on exit.',
                  purpose: 'Learn to use trap for cleanup.',
                },
                {
                  step: 3,
                  title: 'Debug with set -x',
                  description: 'Run a script with `bash -x scriptname` to see each command executed.',
                  purpose: 'Learn basic debugging.',
                },
              ],
              expectedObservations: [
                'The script exits if a command returns non-zero.',
                'The trap removes the temporary file when the script exits.',
                'The `bash -x` output shows each command before execution.',
              ],
            },
            independentPractice: {
              task: 'Create a script that uses set -e, adds a trap to clean up a temporary file, and uses set -x for the first few commands to observe the debugging output.',
              hints: [
                'Use `set -e` after the shebang.',
                'Use `trap "rm -f temp.txt" EXIT` for cleanup.',
                'Use `bash -x scriptname` for debugging mode.',
              ],
            },
            verification: {
              criteria: [
                'The script exits when a command fails (set -e).',
                'The trap cleans up the temporary file on exit.',
                'The `bash -x` output shows commands being executed.',
              ],
              howToCheck: 'Create the script, run it with a failing command, observe the exit. Run with trap and observe cleanup. Run with bash -x and observe the output.',
            },
            commonMistakes: [
              {
                mistake: 'Using `set -e` without understanding its behavior; it may not exit as expected in all cases.',
                whyItOccurs: 'set -e can have edge cases, particularly with commands in if conditions or compound commands.',
                howToAvoid: 'Test set -e behavior carefully and consider using explicit error checking with `if command; then ...; fi`.',
              },
              {
                mistake: 'Forgetting that trap EXIT runs on normal exit too, not just errors.',
                whyItOccurs: 'The EXIT trap runs whenever the script exits, not just on error.',
                howToAvoid: 'Be aware that trap EXIT always runs; design your cleanup accordingly.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What does `set -e` do?',
                'How does `trap` work?',
                'How does `bash -x` help with debugging?',
              ],
              answers: [
                '`set -e` causes the script to exit immediately if a command returns a non-zero exit code.',
                '`trap` specifies a command to run when the script exits. `trap "cmd" EXIT` runs cleanup on exit.',
                '`bash -x script` runs the script in debug mode, outputting each command before execution.',
              ],
            },
            notesPrompt: 'Document error handling techniques you learn. Note the differences between set -e and explicit error checking.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
        ],
      },
    ],
    order: 2,
  },
  {
    id: 'tool-01-03',
    name: 'grep',
    description: 'Pattern matching and text search in files and output. The most essential tool for finding security-relevant information in log files, configuration, and output.',
    domainId: 'domain-01',
    category: 'Text Analysis',
    color: '#10b981',
    difficulty: 'Beginner',
    estimatedSessions: 3,
    modules: [
      {
        id: 'module-01-03-01',
        title: 'Basic Pattern Matching',
        description: 'Introduction to grep for searching text patterns.',
        lessons: [
          {
            id: 'lesson-01-03-01',
            title: 'Basic Pattern Matching',
            moduleId: 'module-01-03-01',
            toolId: 'tool-01-03',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Use grep to search for text patterns in file content.',
              'Understand basic regular expression syntax.',
              'Use grep with command output (piping).',
            ],
            theory: 'grep (Global Regular Expression Print) is a command-line utility for searching text using patterns. Basic regular expressions (BRE) use meta-characters like ., *, and [] to match patterns. Extended regular expressions (ERE) with -E or -G provide more powerful pattern matching.',
            toolOverview: {
              whatItIs: 'grep is a command-line utility for searching text using patterns.',
              whyItExists: 'Allows efficient searching of text files and command output for specific patterns. Essential for log analysis and finding specific information in large datasets.',
              problemsItSolves: ['Finding specific information in large files', 'Searching command output for results', 'Identifying security-relevant entries in logs'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Pattern matching with basic regex', 'Line numbering with -n', 'Case-insensitive searching with -i', 'Recursive searching with -r'],
              strengths: ['Simplicity and speed', 'Widely available on all Unix systems', 'Powerful pattern matching'],
              limitations: ['Basic regex support compared to tools like Perl or Python', 'Can be slow on extremely large files without optimization'],
              professionalUse: 'Log analysis, finding configuration values, identifying security-relevant entries, forensic investigation.',
              comparisonWithSimilar: 'Tools like The Finder search (GUI) or Ripgrep offer similar functionality with different UIs and performance characteristics. grep is the standard CLI tool.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Search for a literal text pattern',
                  description: 'Run `grep "error" app.log` to find lines containing "error".',
                  purpose: 'Learn basic literal pattern searching.',
                },
                {
                  step: 2,
                  title: 'Use basic regular expression',
                  description: 'Run `grep -E "^http" log.txt` to find lines starting with "http".',
                  purpose: 'Learn extended regex with -E flag.',
                },
                {
                  step: 3,
                  title: 'Pipe command output to grep',
                  description: 'Run `ps aux | grep "httpd"` to find httpd processes.',
                  purpose: 'Learn to pipe command output to grep.',
                },
              ],
              expectedObservations: [
                'Lines containing "error" are highlighted in the output.',
                'Lines starting with "http" are matched using the ^ anchor.',
                'The ps output is filtered to show only httpd processes.',
              ],
            },
            independentPractice: {
              task: 'Create a sample log file with entries containing "warning", "error", and "info". Use grep to find all lines with "error", then use grep -i to find all lines with "warning" (case-insensitive).',
              hints: [
                'Use grep -i for case-insensitive matching.',
                'Create the log file with echo commands: echo "error: something failed" > test.log',
              ],
            },
            verification: {
              criteria: [
                'You can search for a literal pattern with grep.',
                'You can use basic regular expressions with -E.',
                'You can pipe command output to grep.',
              ],
              howToCheck: 'Create a test file, run the grep commands, and verify the correct lines are highlighted.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting to quote the pattern argument when it contains spaces or special characters.',
                whyItOccurs: 'The shell interprets unquoted special characters.',
                howToAvoid: 'Always quote the pattern: grep "pattern" file.',
              },
              {
                mistake: 'Confusing basic regex (-G) with extended regex (-E).',
                whyItOccurs: 'Different meta-characters are used in BRE vs. ERE.',
                howToAvoid: 'Use -E for extended regex (more intuitive) or -G for basic regex when needed.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What does grep stand for?',
                'How do you search case-insensitively?',
                'How do you pipe output to grep?',
              ],
              answers: [
                'grep stands for Global Regular Expression Print.',
                'Use the -i flag for case-insensitive searching.',
                'Use the pipe character | to pipe command output to grep.',
              ],
            },
            notesPrompt: 'Document grep patterns you use frequently. Note the difference between basic and extended regex.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-01-03-02',
            title: 'Case-Insensitive and Line Number Searching',
            moduleId: 'module-01-03-01',
            toolId: 'tool-01-03',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Use grep -i for case-insensitive searches.',
              'Use grep -n to display line numbers.',
              'Combine -i and -n for powerful searching.',
            ],
            theory: 'The -i flag makes grep case-insensitive, useful when pattern case varies. The -n flag displays line numbers in the output, helpful for locating specific lines in log files or code.',
            toolOverview: {
              whatItIs: 'Extended options for grep to control search behavior.',
              whyItExists: 'Enables more flexible and informative pattern searching.',
              problemsItSolves: ['Case variations in patterns', 'Losing track of where matches occur in files'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Case-insensitive searching (-i)', 'Line numbering (-n)', 'Combining multiple flags'],
              strengths: ['Flexibility in pattern matching', 'Helpful for log file analysis', 'Easier identification of match locations'],
              limitations: ['May slightly impact performance with very large files', 'Case-insensitivity may not be desired in all scenarios'],
              professionalUse: 'Log analysis where log entries may have varying case, forensic investigation, identifying all occurrences of a pattern regardless of case.',
              comparisonWithSimilar: 'Some graphical search tools offer case-insensitive search by default. grep -i provides this at the CLI level.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Case-insensitive search',
                  description: 'Run `grep -i "error" app.log` to find lines containing "error", "Error", "ERROR", etc.',
                  purpose: 'Learn case-insensitive searching.',
                },
                {
                  step: 2,
                  title: 'Display line numbers',
                  description: 'Run `grep -n "http" log.txt` to show line numbers along with matches.',
                  purpose: 'Learn to display line numbers.',
                },
                {
                  step: 3,
                  title: 'Combine -i and -n',
                  description: 'Run `grep -in "warning" syslog.txt` to find all warning variants with line numbers.',
                  purpose: 'Learn to combine flags.',
                },
              ],
              expectedObservations: [
                'Lines containing "error" (any case) are matched.',
                'Line numbers appear at the start of each output line.',
                'Both case-insensitivity and line numbering work together.',
              ],
            },
            independentPractice: {
              task: 'Create a log file with entries in varying cases. Use grep -i to find all case variants of "fail", and grep -n to show line numbers for "info" entries.',
              hints: [
                'Use -i for case variations.',
                'Use -n to number lines.',
              ],
            },
            verification: {
              criteria: [
                'You can perform case-insensitive searches with grep -i.',
                'You can display line numbers with grep -n.',
                'You can combine -i and -n flags.',
              ],
              howToCheck: 'Create a test file with varying cases, run the grep commands, and verify correct output.',
            },
            commonMistakes: [
              {
                mistake: 'Assuming grep is always case-insensitive.',
                whyItOccurs: 'By default, grep is case-sensitive.',
                howToAvoid: 'Remember to add -i for case-insensitive searching.',
              },
              {
                mistake: 'Misinterpreting line numbers when combining with other flags.',
                whyItOccurs: 'Line numbers may not correspond to expectations when combined with -r or -n.',
                howToAvoid: 'Test the combination of flags on a small file first.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of the -i flag?',
                'How do you display line numbers?',
                'Can you combine -i and -n?',
              ],
              answers: [
                'The -i flag makes grep case-insensitive.',
                'The -n flag displays line numbers alongside matches.',
                'Yes, flags can be combined, e.g., grep -in.',
              ],
            },
            notesPrompt: 'Document grep usage patterns you encounter in your work. Note when case-insensitive searching is most helpful.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-01-03-03',
            title: 'Recursive File Searching and Extended Regex',
            moduleId: 'module-01-03-01',
            toolId: 'tool-01-03',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Use grep -r for recursive search through directories.',
              'Use grep -E or -G for extended regular expressions.',
              'Combine flags for complex search criteria.',
            ],
            theory: 'The -r flag enables recursive searching through subdirectories. Extended regular expressions (-E) support more powerful pattern matching including | (OR), +, ?, and grouping (). This allows complex search criteria that basic grep cannot achieve.',
            toolOverview: {
              whatItIs: 'Advanced grep options for recursive and extended regex searching.',
              whyItExists: 'Enables searching across entire directory trees and complex pattern matching.',
              problemsItSolves: ['Searching multiple files and subdirectories', 'Complex pattern matching beyond basic regex'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Recursive searching (-r)', 'Extended regex (-E)', 'Combining flags'],
              strengths: ['Comprehensive searching across directories', 'Powerful pattern matching', 'Flexibility for complex criteria'],
              limitations: ['Can be slow on very deep or large directory trees', 'Complex regex patterns may be difficult to construct'],
              professionalUse: 'System-wide log analysis, forensic investigation across multiple files, finding patterns in entire directory structures.',
              comparisonWithSimilar: 'Tools like Ripgrep offer similar functionality with better performance in some cases. grep -r remains the standard CLI approach.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Recursive search in home directory',
                  description: 'Run `grep -r "password" ~/ --include="*.log"` to find "password" in .log files recursively.',
                  purpose: 'Learn recursive searching.',
                },
                {
                  step: 2,
                  title: 'Extended regex for OR pattern',
                  description: 'Run `grep -E "error|warning" log.txt` to find lines containing "error" or "warning".',
                  purpose: 'Learn extended regex OR operator.',
                },
                {
                  step: 3,
                  title: 'Combine recursive and extended regex',
                  description: 'Run `grep -r -E "confidential|secret" /etc/ --include="*.conf"` to find confidential patterns in config files.',
                  purpose: 'Learn to combine recursive and extended regex.',
                },
              ],
              expectedObservations: [
                'The search traverses all subdirectories of ~/.',
                'Lines containing "error" or "warning" are matched.',
                'The search finds "confidential" or "secret" in .conf files under /etc/.',
              ],
            },
            independentPractice: {
              task: 'Create a directory structure with several .log and .conf files containing various text. Use grep -r to search for "error" recursively, then use grep -E to find lines matching "error|warning" in a single file.',
              hints: [
                'Use --include to limit search to specific file types.',
                'Use -E for the OR operator.',
              ],
            },
            verification: {
              criteria: [
                'You can perform recursive searching with grep -r.',
                'You can use extended regex with -E for OR patterns.',
                'You can combine recursive and extended regex.',
              ],
              howToCheck: 'Create test directories and files, run the grep commands, and verify the correct matches are found.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting --include or --exclude flags can lead to searching entire directory trees unintentionally.',
                whyItOccurs: 'Without --include, grep -r searches all file types.',
                howToAvoid: 'Always specify --include when looking for specific file types.',
              },
              {
                mistake: 'Misusing the | character in basic regex (-G) instead of -E.',
                whyItOccurs: 'The pipe character has different meaning in basic vs. extended regex.',
                howToAvoid: 'Use -E for extended regex when using |, +, ?, or grouping.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What does the -r flag do?',
                'How do you use extended regex with -E?',
                'How do you combine recursive and extended regex?',
              ],
              answers: [
                'The -r flag enables recursive searching through subdirectories.',
                'The -E flag enables extended regular expressions with more powerful pattern matching.',
                'Combine -r and -E for comprehensive searching.',
              ],
            },
            notesPrompt: 'Document recursive search patterns you use. Note the importance of --include to limit search scope.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
        ],
      },
    ],
    order: 3,
  },
  {
    id: 'tool-01-04',
    name: 'awk',
    description: 'Field extraction and text processing. Powerful pattern-based language for extracting specific data from structured text output.',
    domainId: 'domain-01',
    category: 'Text Analysis',
    color: '#f59e0b',
    difficulty: 'Intermediate',
    estimatedSessions: 4,
    modules: [
      {
        id: 'module-01-04-01',
        title: 'Field Extraction Basics',
        description: 'Introduction to awk for extracting specific fields from text.',
        lessons: [
          {
            id: 'lesson-01-04-01',
            title: 'Field Extraction Basics',
            moduleId: 'module-01-04-01',
            toolId: 'tool-01-04',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Use awk to extract specific fields from text.',
              'Understand field separators and the $1, $2, etc. syntax.',
              'Print selected columns from output.',
            ],
            theory: 'awk processes text line by line, automatically splitting each line into fields. The default field separator is whitespace. Fields are referenced as $1, $2, etc., where $1 is the first field. The special variable $0 represents the entire line. The -F flag sets a custom field separator.',
            toolOverview: {
              whatItIs: 'awk is a scripting language used for field extraction and text processing.',
              whyItExists: 'Provides a concise and efficient way to extract and manipulate fields from text streams. Essential for log parsing, data extraction, and report generation.',
              problemsItSolves: ['Extracting specific columns from command output', 'Parsing structured text like CSV or log files', 'Generating reports from text data'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Field variables ($1, $2, etc.)', 'Custom field separators (-F)', 'Built-in variables (NR, NF)'],
              strengths: ['Efficient text processing', 'Concise syntax for field extraction', 'Built-in variables for line and field counting'],
              limitations: ['Limited string manipulation functions compared to Python', 'Less familiar to users accustomed to other languages', 'Limited array support'],
              professionalUse: 'Log parsing, data extraction, report generation, system administration.',
              comparisonWithSimilar: 'Tools like cut provide simpler field extraction. Python offers more powerful text processing but with more verbose syntax.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Print the first field',
                  description: 'Run `ps aux | awk \'{print $1}\'` to print the user field.',
                  purpose: 'Learn to print specific fields.',
                },
                {
                  step: 2,
                  title: 'Print multiple fields',
                  description: 'Run `ps aux | awk \'{print $1, $2, $3}\'` to print user, PID, and CPU.',
                  purpose: 'Learn to print multiple fields.',
                },
                {
                  step: 3,
                  title: 'Use a custom separator',
                  description: 'Run `echo "a:b:c" | awk -F : \'{print $2}\'` to print the second field using : as separator.',
                  purpose: 'Learn custom field separators.',
                },
              ],
              expectedObservations: [
                '`awk \'{print $1}\'` outputs the first field (user) from each line of ps aux output.',
                '`awk \'{print $1, $2, $3}\'` outputs the first three fields separated by spaces.',
                '`awk -F : \'{print $2}\'` outputs the second field using : as the separator.',
              ],
            },
            independentPractice: {
              task: 'Run `ps aux | awk \'{print $1, $3}\'` to print the user and CPU usage. Then run `echo "apple:banana:cherry" | awk -F : \'{print $3}\'` to print the third field using : as separator.',
              hints: [
                '$1 is the first field, $2 is the second, etc.',
                'Use -F to set a custom separator.',
              ],
            },
            verification: {
              criteria: [
                'You can print specific fields with awk.',
                'You can print multiple fields.',
                'You can use a custom separator with -F.',
              ],
              howToCheck: 'Run the demonstration commands and verify the correct fields are printed.',
            },
            commonMistakes: [
              {
                mistake: 'Using 0-based indexing; awk is 1-based, so $1 is the first field.',
                whyItOccurs: 'Programmers accustomed to 0-based languages may expect $0 to be the first field.',
                howToAvoid: 'Remember that $1 is the first field, $2 is the second, and $0 is the entire line.',
              },
              {
                mistake: 'Forgetting to quote the -F argument.',
                whyItOccurs: 'Unquoted separator characters may not be interpreted correctly.',
                howToAvoid: 'Always quote the -F argument: awk -F ":" or awk -F \":\".',
              },
            ],
            knowledgeReview: {
              questions: [
                'What does $1 represent in awk?',
                'How do you set a custom field separator?',
                'What does $0 represent?',
              ],
              answers: [
                '$1 represents the first field in each line of input.',
                'Use -F followed by the separator, e.g., awk -F :.',
                '$0 represents the entire line of input.',
              ],
            },
            notesPrompt: 'Document awk field extraction patterns you use. Note the difference between $0 and $1, and when to use custom separators.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-01-04-02',
            title: 'Pattern-Based Printing and Filtering',
            moduleId: 'module-01-04-01',
            toolId: 'tool-01-04',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use awk to filter lines matching patterns.',
              'Print lines matching specific patterns.',
              'Use built-in variables like NR and NF.',
            ],
            theory: 'awk supports pattern matching using /pattern/ syntax. Lines matching the pattern are processed, typically with a print statement. Built-in variable NR (Number of Records) tracks the current line number, and NF (Number of Fields) tracks the number of fields in the current line.',
            toolOverview: {
              whatItIs: 'awk pattern-based printing and filtering.',
              whyItExists: 'Allows selective printing of lines based on content, essential for log analysis and data filtering.',
              problemsItSolves: ['Filtering log entries', 'Extracting specific lines from large datasets', 'Identifying specific events in text data'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Pattern matching with /pattern/', 'Built-in variables NR and NF', 'Conditional processing'],
              strengths: ['Efficient filtering', 'Built-in line and field counting', 'Conditional processing capabilities'],
              limitations: ['Limited complex pattern matching compared to Python', 'Conditional logic syntax can be confusing'],
              professionalUse: 'Log analysis, extracting specific events, data filtering for reports.',
              comparisonWithSimilar: 'Tools like grep can filter lines, but awk provides more powerful field-based filtering and processing.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Print lines matching a pattern',
                  description: 'Run `ps aux | awk \'/httpd\'` to print lines containing "httpd".',
                  purpose: 'Learn pattern-based printing.',
                },
                {
                  step: 2,
                  title: 'Use NR and NF',
                  description: 'Run `awk \'{print NR, NF}\' file.txt` to print the line number and field count.',
                  purpose: 'Learn built-in variables.',
                },
                {
                  step: 3,
                  title: 'Combine pattern matching and NR/NF',
                  description: 'Run `awk \'/error/ {print NR, $0}\' log.txt` to print line numbers and content for lines containing "error".',
                  purpose: 'Learn to combine pattern matching and built-in variables.',
                },
              ],
              expectedObservations: [
                'Lines containing "httpd" are printed.',
                'Each output line shows the line number and number of fields.',
                'Lines containing "error" are printed with their line numbers and full content.',
              ],
            },
            independentPractice: {
              task: 'Create a sample text file with 5 lines. Use awk to print the line number and number of fields for each line with `awk \'{print NR, NF}\' file.txt`. Then use awk to print lines containing "error" with their line numbers using `awk \'{if /error/ print NR, $0}\' file.txt`.',
              hints: [
                'NR starts at 1 and increments for each line.',
                'NF gives the number of fields on the current line.',
              ],
            },
            verification: {
              criteria: [
                'You can print lines matching a pattern with awk.',
                'You can use NR and NF built-in variables.',
                'You can combine pattern matching with NR and NF.',
              ],
              howToCheck: 'Create a test file, run the awk commands, and verify the correct output.',
            },
            commonMistakes: [
              {
                mistake: 'Confusing NR (line number) with NF (number of fields on the current line).',
                whyItOccurs: 'Both are built-in variables with similar names but different meanings.',
                howToAvoid: 'Remember: NR = line number, NF = number of fields in current line.',
              },
              {
                mistake: 'Forgetting that awk processes line by line; patterns apply to the current line.',
                whyItOccurs: 'Beginners may try to search across multiple lines without understanding awk\'s line-by-line processing.',
                howToAvoid: 'Understand that awk processes one line at a time; use awk -v or other techniques for multi-line patterns if needed.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What does NR stand for?',
                'What does NF stand for?',
                'How do you print lines matching a pattern?',
              ],
              answers: [
                'NR stands for Number of Records (the current line number).',
                'NF stands for Number of Fields (the number of fields on the current line).',
                'Use /pattern/ {print} to print lines matching a pattern.',
              ],
            },
            notesPrompt: 'Document awk patterns and built-in variable usage. Note the difference between NR and NF and when to use each.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-01-04-03',
            title: 'Formatting Output with User-Defined Formats',
            moduleId: 'module-01-04-01',
            toolId: 'tool-01-04',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use awk printf to format output with custom formats.',
              'Create custom output formats with format specifiers.',
              'Specify field separators in output with OFS.',
            ],
            theory: 'awk\'s printf function provides formatted output similar to C language printf. Format specifiers like %d (decimal), %s (string), and %f (floating point) control the output format. The OFS (Output Field Separator) variable controls the separator between printed fields.',
            toolOverview: {
              whatItIs: 'awk printf for formatted output.',
              whyItExists: 'Provides control over output format, essential for generating reports and structured data export.',
              problemsItSolves: ['Generating formatted reports', 'Exporting data in a specific format', 'Controlling number and string formatting'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['printf function', 'Format specifiers (%d, %s, %f)', 'OFS (Output Field Separator)'],
              strengths: ['Controlled output format', 'Familiar C-like syntax', 'Professional-looking reports'],
              limitations: ['Format specifiers have limitations compared to Python f-strings', 'May require understanding of C printf conventions'],
              professionalUse: 'Report generation, data export, creating structured output for further processing.',
              comparisonWithSimilar: 'Tools like column provide column formatting. Python f-strings offer more flexible formatting but with more verbose syntax.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Use printf for formatted output',
                  description: 'Run `awk \'{printf \"User: %s, CPU: %s\\\", $1, $3}\' ps aux` to print formatted user and CPU.',
                  purpose: 'Learn printf formatting.',
                },
                {
                  step: 2,
                  title: 'Use OFS for output field separator',
                  description: 'Run `awk -F : \'{OFS=\",\\"; print $1, $2, $3}\' file.txt` to set output separator.',
                  purpose: 'Learn OFS.',
                },
                {
                  step: 3,
                  title: 'Combine printf and OFS',
                  description: 'Run `awk -F : \'{printf \"%s, %s, %s\\\", $1, $2, $3}\' file.txt` to combine printf and OFS.',
                  purpose: 'Learn to combine printf and OFS.',
                },
              ],
              expectedObservations: [
                'The printf output is formatted as "User: <value>, CPU: <value>".',
                'The OFS changes the default separator between printed fields.',
                'The combined output uses printf format specifiers and OFS.',
              ],
            },
            independentPractice: {
              task: 'Run `awk \'{printf \"User: %s, CPU: %.2f\\\", $1, $3}\' ps aux` to print user and CPU usage with CPU rounded to 2 decimal places. Then run `awk -F : \'{OFS=\",\\"; print $1, $2, $3}\' /etc/passwd` to see OFS in action.',
              hints: [
                'Use %.2f for floating-point with 2 decimal places.',
                'OFS can be set with awk -F and assignment.',
              ],
            },
            verification: {
              criteria: [
                'You can use printf for formatted output.',
                'You can use format specifiers like %d and %s.',
                'You can set and use OFS for output separation.',
              ],
              howToCheck: 'Run the demonstration commands and verify the formatted output.',
            },
            commonMistakes: [
              {
                mistake: 'Confusing print and printf; print outputs raw, printf formats output.',
                whyItOccurs: 'Beginners may not be familiar with the C-style printf function.',
                howToAvoid: 'Remember: print outputs values separated by OFS; printf uses format specifiers.',
              },
              {
                mistake: 'Misusing format specifiers; e.g., using %d for strings.',
                whyItOccurs: 'Format specifiers have specific types: %d for integers, %f for floating point, %s for strings.',
                howToAvoid: 'Use the correct format specifier for the data type.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the difference between print and printf?',
                'What does %s represent in printf?',
                'How do you set OFS?',
              ],
              answers: [
                'print outputs values separated by OFS; printf uses format specifiers to control output format.',
                '%s represents a string value.',
                'Use -F : \'{OFS=\",\\"; print ...}\' or awk -F : \'{OFS=\",\\"; ...}\'.',
              ],
            },
            notesPrompt: 'Document printf format specifiers you use. Note the difference between print and printf, and when to use each.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-01-04-04',
            title: 'Report Generation from Structured Data',
            moduleId: 'module-01-04-01',
            toolId: 'tool-01-04',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use awk to generate reports from structured data.',
              'Calculate sums and averages using associative arrays.',
              'Group data by fields using associative arrays.',
            ],
            theory: 'awk associative arrays allow grouping data by keys and computing sums, averages, and other statistics. The BEGIN block runs before processing, and the END block runs after processing all input, making them ideal for summary statistics.',
            toolOverview: {
              whatItIs: 'awk report generation using associative arrays.',
              whyItExists: 'Provides powerful data analysis capabilities for summarizing and processing text-based data.',
              problemsItSolves: ['Counting occurrences of events', 'Calculating averages and sums from log data', 'Grouping data by categories'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Associative arrays', 'BEGIN and END blocks', 'Sum and average calculation'],
              strengths: ['Powerful data analysis', 'Efficient summary statistics', 'Works well with log files and text data'],
              limitations: ['Limited data types (strings and numbers only)', 'Complex multi-dimensional arrays are challenging'],
              professionalUse: 'Log analysis, summarizing security events, generating reports from structured data.',
              comparisonWithSimilar: 'Tools like Excel provide graphical data analysis. Python pandas offers more powerful analysis but with more verbose syntax.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Count log entries per hour',
                  description: 'Run `awk \'{hour=$1; counts[hour]++} END {for (h in counts) print h, counts[h]}\' access.log` to count entries per hour.',
                  purpose: 'Learn to count and summarize.',
                },
                {
                  step: 2,
                  title: 'Calculate average response time',
                  description: 'Run `awk \'{sum+=$3; count++} END {print sum/count}\' access.log` to calculate average response time.',
                  purpose: 'Learn to calculate averages.',
                },
              ],
              expectedObservations: [
                'The END block outputs counts per hour after processing all input.',
                'The average response time is calculated and printed.',
              ],
            },
            independentPractice: {
              task: 'Create a sample access log with timestamps. Use awk to count entries per hour and calculate the average of a numeric column.',
              hints: [
                'Use the BEGIN block for initialization if needed.',
                'Use the END block for summary output.',
              ],
            },
            verification: {
              criteria: [
                'You can count occurrences using associative arrays.',
                'You can calculate sums and averages.',
                'You can group data using associative arrays.',
              ],
              howToCheck: 'Create a test log file, run the awk commands, and verify the correct summary statistics.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting to initialize associative arrays; they are created on first use.',
                whyItOccurs: 'awk creates arrays on first assignment, but explicit initialization may be needed for complex scenarios.',
                howToAvoid: 'Use the BEGIN block to explicitly initialize arrays if needed.',
              },
              {
                mistake: 'Misusing BEGIN and END blocks; BEGIN runs before processing, END runs after.',
                whyItOccurs: 'Beginners may confuse when each block runs.',
                howToAvoid: 'Remember: BEGIN runs before any input is processed; END runs after all input is processed.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of the BEGIN block?',
                'What is the purpose of the END block?',
                'How do you calculate a sum using associative arrays?',
              ],
              answers: [
                'The BEGIN block runs before any input is processed; typically used for initialization.',
                'The END block runs after all input has been processed; typically used for summary output.',
                'Use associative arrays like counts[hour]++; in the END block, iterate through the array to output counts.',
              ],
            },
            notesPrompt: 'Document awk report generation patterns you use. Note the importance of BEGIN and END blocks for summary statistics.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
            },
        ],
      },
    ],
    order: 4,
  },
  {
    id: 'tool-01-05',
    name: 'sed',
    description: 'Stream editing for filtering and transforming text. Used for modifying log output, configuration files, and extracting specific data portions.',
    domainId: 'domain-01',
    category: 'Text Analysis',
    color: '#ef4444',
    difficulty: 'Intermediate',
    estimatedSessions: 4,
    modules: [
      {
        id: 'module-01-05-01',
        title: 'Stream Editing Fundamentals',
        description: 'Introduction to sed for basic text substitution.',
        lessons: [
          {
            id: 'lesson-01-05-01',
            title: 'Stream Editing Fundamentals',
            moduleId: 'module-01-05-01',
            toolId: 'tool-01-05',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Use sed to perform basic text substitutions.',
              'Understand the sed command syntax sed \'s/pattern/replacement/\'.',
              'Use the global replacement flag.',
            ],
            theory: 'sed (stream editor) is a utility that parses and transforms text. The basic command structure sed \'s/pattern/replacement/\' replaces the first occurrence of pattern on each line with replacement. The global flag g replaces all occurrences on each line.',
            toolOverview: {
              whatItIs: 'sed is a stream editor for filtering and transforming text.',
              whyItExists: 'Provides powerful text transformation capabilities for modifying log files, configuration files, and other text data.',
              problemsItSolves: ['Modifying log output', 'Changing configuration file values', 'Extracting and transforming specific data portions'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Basic substitution s/pattern/replacement/', 'Global replacement flag g', 'Line-specific editing'],
              strengths: ['Powerful text transformation', 'Scriptable for batch modifications', 'Works well in bash pipelines'],
              limitations: ['Greedy matching can produce unexpected results', 'Complex patterns may be difficult to construct', 'In-place editing (-i) can be risky without backups'],
              professionalUse: 'Log modification, configuration file changes, text transformation in bash pipelines.',
              comparisonWithSimilar: 'Tools like Python scripts offer more powerful text processing. Perl provides similar stream editing capabilities with different syntax.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Basic substitution',
                  description: 'Run `sed -i \'s/error/WARNING\' app.log` to replace the first occurrence of "error" with "WARNING" on each line.',
                  purpose: 'Learn basic substitution.',
                },
                {
                  step: 2,
                  title: 'Global replacement',
                  description: 'Run `sed -i \'s/error/WARNING/g\' app.log` to replace all occurrences of "error" with "WARNING" on each line.',
                  purpose: 'Learn the global replacement flag.',
                },
                {
                  step: 3,
                  title: 'Case-insensitive substitution',
                  description: 'Run `sed -i \'s/Error/WARNING/ig\' app.log` to replace case-insensitively.',
                  purpose: 'Learn case-insensitive substitution.',
                },
              ],
              expectedObservations: [
                'The first occurrence of "error" is replaced with "WARNING" on each line.',
                'All occurrences of "error" are replaced with "WARNING" on each line.',
                'Case-insensitive replacement works regardless of case.',
              ],
            },
            independentPractice: {
              task: 'Create a sample text file with multiple occurrences of "error" on different lines. Use sed to replace the first occurrence with "FIXED" on each line, then use the global flag to replace all occurrences.',
              hints: [
                'Use sed \'s/error/FIXED\' for first occurrence only.',
                'Use sed \'s/error/FIXED/g\' for all occurrences.',
                'Use sed \'s/error/FIXED/ig\' for case-insensitive all occurrences.',
              ],
            },
            verification: {
              criteria: [
                'You can perform basic substitution with sed.',
                'You can use the global replacement flag g.',
                'You can perform case-insensitive substitution with the i flag.',
              ],
              howToCheck: 'Create a test file, run the sed commands, and verify the correct replacements are made.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting the g flag when you want to replace all occurrences.',
                whyItOccurs: 'By default, sed only replaces the first occurrence on each line.',
                howToAvoid: 'Remember to add the g flag for global replacement.',
              },
              {
                mistake: 'Using -i without a backup extension on macOS, which can result in data loss.',
                whyItOccurs: 'On macOS, sed -i requires an extension argument (e.g., sed -i .bak).',
                howToAvoid: 'On macOS, use sed -i .bak to create a backup. On Linux, sed -i works without an extension.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What does the g flag do in sed?',
                'How do you perform case-insensitive substitution?',
                'What should you know about using -i on macOS vs. Linux?',
              ],
              answers: [
                'The g flag replaces all occurrences on each line, not just the first.',
                'Use the i flag for case-insensitive matching: sed \'s/pattern/replacement/ig\'.',
                'On macOS, sed -i requires a backup extension (e.g., .bak). On Linux, it works without an extension.',
              ],
            },
            notesPrompt: 'Document sed substitution patterns you use. Note the importance of the g flag and platform differences for -i.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-01-05-02',
            title: 'Line Deletion and Selection',
            moduleId: 'module-01-05-01',
            toolId: 'tool-01-05',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Use sed to delete specific lines.',
              'Use sed to select specific lines by number or pattern.',
              'Combine sed operations for complex editing.',
            ],
            theory: 'sed can delete lines using the d command and select lines using the p command. Line numbers can be specified literally, or patterns can be used for pattern-based selection. The n p command prints line n.',
            toolOverview: {
              whatItIs: 'sed line deletion and selection.',
              whyItExists: 'Allows precise text modification by removing or displaying specific lines.',
              problemsItSolves: ['Removing unwanted lines from log files', 'Selecting specific lines for further processing', 'Cleaning up configuration files'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Delete lines with d', 'Print lines with p', 'Line number selection', 'Pattern-based selection'],
              strengths: ['Precise text modification', 'Pipeline integration', 'Batch editing capabilities'],
              limitations: ['Risk of accidental data loss', 'Line numbers may change if file content changes', 'Pattern matching can be greedy'],
              professionalUse: 'Log cleanup, configuration file modification, removing sensitive data from outputs.',
              comparisonWithSimilar: 'Tools like head and tail provide basic line selection. Python scripts offer more powerful text processing.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Delete the first line',
                  description: 'Run `sed -i \'1d\' app.log` to delete the first line.',
                  purpose: 'Learn to delete the first line.',
                },
                {
                  step: 2,
                  title: 'Print specific lines',
                  description: 'Run `sed -n \'3,5 p\' app.log` to print lines 3 through 5.',
                  purpose: 'Learn to print specific lines.',
                },
                {
                  step: 3,
                  title: 'Delete lines matching a pattern',
                  description: 'Run `sed -i \'/#comment/d\' app.log` to delete lines starting with #.',
                  purpose: 'Learn pattern-based deletion.',
                },
              ],
              expectedObservations: [
                'The first line is removed from the file.',
                'Lines 3-5 are printed (but not modified in-place without -i).',
                'Lines starting with # are deleted from the file.',
              ],
            },
            independentPractice: {
              task: 'Create a sample text file with 10 lines. Use sed to delete the first and last lines, then use sed to print only lines 3-7.',
              hints: [
                'Use 1d to delete the first line.',
                'Use sed -n \'3,5 p\' to print lines 3-5.',
                'Use pattern-based deletion with /pattern/d.',
              ],
            },
            verification: {
              criteria: [
                'You can delete specific lines with sed.',
                'You can print specific lines with sed.',
                'You can delete lines matching a pattern.',
              ],
              howToCheck: 'Create a test file, run the sed commands, and verify the correct lines are deleted or printed.',
            },
            commonMistakes: [
              {
                mistake: 'Using -i without understanding it modifies the file in-place permanently.',
                whyItOccurs: 'The -i flag edits the file directly, without creating a backup (on Linux).',
                howToAvoid: 'Always test sed commands without -i first by piping to cat or viewing the output.',
              },
              {
                mistake: 'Deleting more lines than intended due to pattern matching.',
                whyItOccurs: 'Pattern matching may be broader than expected, especially with special regex characters.',
                howToAvoid: 'Test pattern matching on a copy of the file first, or use more specific patterns.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you delete the first line of a file?',
                'How do you print specific lines by number?',
                'How do you delete lines matching a pattern?',
              ],
              answers: [
                'Use sed -i \'1d\' to delete the first line.',
                'Use sed -n \'3,5 p\' to print lines 3 through 5.',
                'Use sed -i \'/#pattern/d\' to delete lines matching a pattern.',
              ],
            },
            notesPrompt: 'Document sed line deletion and selection patterns you use. Always test commands without -i first.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-01-05-03',
            title: 'Advanced Operations with Pattern and Hold Spaces',
            moduleId: 'module-01-05-01',
            toolId: 'tool-01-05',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use sed advanced operations including pattern and hold spaces.',
              'Use the \'b\' (branch) command for conditional branching.',
              'Use the \'a\' (append) command for appending text.',
            ],
            theory: 'sed advanced operations include pattern space (where the current line is held) and hold space (where text can be saved for later use). The \'b\' command branches to a label, allowing conditional execution. The \'a\' command appends text to the hold space.',
            toolOverview: {
              whatItIs: 'sed advanced operations with pattern and hold spaces.',
              whyItExists: 'Enables complex text transformation scenarios that basic substitution and line selection cannot achieve.',
              problemsItSolves: ['Complex multi-line pattern processing', 'Conditional text transformation', 'Saving and restoring text across lines'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Pattern space', 'Hold space', 'Branch command (b)', 'Append command (a)'],
              strengths: ['Complex text transformation capabilities', 'Conditional processing', 'Saving and restoring text'],
              limitations: ['Steep learning curve', 'Complex syntax can be difficult to debug', 'Pattern matching can be unpredictable'],
              professionalUse: 'Complex log manipulation, multi-line pattern processing, advanced text transformation in security tool development.',
              comparisonWithSimilar: 'Perl and Python provide more powerful text processing. sed\'s model is more limited but integrated into the shell pipeline.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Swap two fields using pattern space',
                  description: 'Demonstration of swapping the first and third fields in a CSV line using sed pattern space manipulation.',
                  purpose: 'Learn pattern space manipulation.',
                },
                {
                  step: 2,
                  title: 'Append text to hold space',
                  description: 'Demonstration of using the \'a\' command to append text to the hold space, then print combined output.',
                  purpose: 'Learn hold space operations.',
                },
                {
                  step: 3,
                  title: 'Conditional branching with \'b\'',
                  description: 'Demonstration of using the \'b\' command to branch to a label based on a condition.',
                  purpose: 'Learn conditional branching.',
                },
              ],
              expectedObservations: [
                'Pattern space holds the current line being processed.',
                'Hold space can store text for later use across multiple sed commands.',
                'The \'b\' command branches to a labeled section of the script.',
              ],
            },
            independentPractice: {
              task: 'Create a sample CSV line and use sed to swap the first and third fields using pattern space manipulation. Then use the \'a\' command to append a tag to the hold space and print the combined result.',
              hints: [
                'Pattern space is the default holding area for the current line.',
                'Hold space persists across sed commands in a script.',
              ],
            },
            verification: {
              criteria: [
                'You can perform pattern space manipulation.',
                'You can use the \'a\' command to append text.',
                'You can use the \'b\' command for conditional branching.',
              ],
              howToCheck: 'Create test input and run the sed commands to observe pattern space and hold space operations.',
            },
            commonMistakes: [
              {
                mistake: 'Overlooking that pattern space and hold space are separate areas.',
                whyItOccurs: 'Beginners may try to use hold space when pattern space suffices, or vice versa.',
                howToAvoid: 'Understand the distinction: pattern space = current line, hold space = saved text for later.',
              },
              {
                mistake: 'Misusing the \'b\' command label syntax.',
                whyItOccurs: 'The \'b\' command requires a label name: \'b label\'.',
                howToAvoid: 'Always specify a label name when using the branch command: \'b mylabel\'.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the difference between pattern space and hold space?',
                'How does the \'b\' command work?',
                'How does the \'a\' command work?',
              ],
              answers: [
                'Pattern space holds the current line being processed; hold space stores text for later use.',
                'The \'b\' command branches to a labeled section: \'b label\'.',
                'The \'a\' command appends text to the hold space.',
              ],
            },
            notesPrompt: 'Document sed advanced operations you learn. Note the distinction between pattern space and hold space, and the label syntax for the \'b\' command.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-01-05-04',
            title: 'Practical Applications: Log Modification and Configuration File Changes',
            moduleId: 'module-01-05-01',
            toolId: 'tool-01-05',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use sed for practical text transformation in real-world scenarios.',
              'Modify log files and configuration files using sed.',
              'Combine sed operations in bash scripts.',
            ],
            theory: 'sed is widely used in system administration for log normalization, configuration file changes, and text transformation in bash scripts. Combining sed operations allows complex modifications in a single pipeline.',
            toolOverview: {
              whatItIs: 'sed practical applications for system administration.',
              whyItExists: 'Provides efficient text transformation for real-world administrative tasks.',
              problemsItSolves: ['Normalizing log formats', 'Replacing configuration directives', 'Automating text transformation in scripts'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Log normalization', 'Configuration file modification', 'Script integration'],
              strengths: ['Efficient text transformation', 'Pipeline integration', 'Scriptable for batch modifications'],
              limitations: ['Complex error handling in scripts', 'Risk of unintended modifications', 'Platform differences for -i flag'],
              professionalUse: 'System administration, log normalization, configuration management, deployment scripts.',
              comparisonWithSimilar: 'Python scripts provide more powerful text processing. sed remains the standard for quick, pipeline-based text transformation.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Normalize log levels',
                  description: 'Run `sed -i \'s/\\<info\\>/notice/g\' app.log` to normalize log levels from info to notice.',
                  purpose: 'Learn log normalization.',
                },
                {
                  step: 2,
                  title: 'Replace configuration directives',
                  description: 'Run `sed -i \'s/Allow from 192.168.1.0\\/24/Allow from 10.0.0.0\\/8\' httpd.conf` to replace a CIDR range in an Apache config.',
                  purpose: 'Learn configuration file modification.',
                },
                {
                  step: 3,
                  title: 'Combine sed operations in a script',
                  description: 'Write a bash script that uses multiple sed operations to normalize a log file and replace config directives.',
                  purpose: 'Learn to combine sed operations.',
                },
              ],
              expectedObservations: [
                'Log levels are normalized from info to notice.',
                'The Apache config directive is replaced with the new CIDR range.',
                'The bash script combines multiple sed operations successfully.',
              ],
            },
            independentPractice: {
              task: 'Create a sample log file and Apache config file. Use sed to normalize log levels and replace a configuration directive. Then write a bash script that combines both operations.',
              hints: [
                'Test sed commands without -i first by piping to cat.',
                'Backup important files before using -i.',
              ],
            },
            verification: {
              criteria: [
                'You can normalize log levels with sed.',
                'You can replace configuration directives.',
                'You can combine sed operations in a bash script.',
              ],
              howToCheck: 'Create test files, run the sed commands, and verify the modifications.',
            },
            commonMistakes: [
              {
                mistake: 'Using -i without testing on a copy of the file first.',
                whyItOccurs: 'The -i flag modifies the file in-place permanently, which can result in data loss if the command has an error.',
                howToAvoid: 'Always test sed commands without -i by piping the output to cat or a variable.',
              },
              {
                mistake: 'Using special regex characters without escaping.',
                whyItOccurs: 'Characters like ., *, ^, $ have special meaning in regex and must be escaped if treated literally.',
                howToAvoid: 'Escape special characters with backslash: \\\\., \\\\*, \\\\^, \\\\$.',
              },
            ],
            knowledgeReview: {
              questions: [
                'Why should you test sed commands without -i first?',
                'How do you escape special regex characters?',
                'What are common pitfalls when combining sed operations?',
              ],
              answers: [
                'Testing without -i prevents permanent modifications if the command has an error.',
                'Special regex characters must be escaped with backslash.',
                'Pattern matching can be broader than intended; test on copies of files.',
              ],
            },
            notesPrompt: 'Document sed practical applications you use. Always test on copies of important files, and escape special regex characters.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
            },
        ],
      },
    ],
    order: 5,
  },
  {
    id: 'tool-01-06',
    name: 'find',
    description: 'File search and discovery. Recursively find files matching criteria - essential for locating log files, configuration, and security-relevant artifacts.',
    domainId: 'domain-01',
    category: 'File Management',
    color: '#8b5cf6',
    difficulty: 'Beginner',
    estimatedSessions: 3,
    modules: [
      {
        id: 'module-01-06-01',
        title: 'File Search Fundamentals',
        description: 'Introduction to find for searching files by name and type.',
        lessons: [
          {
            id: 'lesson-01-06-01',
            title: 'File Search Fundamentals',
            moduleId: 'module-01-06-01',
            toolId: 'tool-01-06',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Use find to search for files by name.',
              'Understand the basic find command structure.',
              'Use primary expressions like -name and -type.',
            ],
            theory: 'The find command traverses directory trees and applies user-defined expressions to each file encountered. Primary expressions include -name for name patterns and -type for file types. The basic syntax is find <path> <expressions>.',
            toolOverview: {
              whatItIs: 'find is a command-line utility for recursively searching for files.',
              whyItExists: 'Provides comprehensive file discovery capabilities essential for locating log files, configuration artifacts, and security-relevant files across directory trees.',
              problemsItSolves: ['Locating log files in deep directory structures', 'Finding configuration files', 'Identifying security-relevant artifacts across the filesystem'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Recursive directory traversal', '-name pattern matching', '-type file type specification'],
              strengths: ['Comprehensive file discovery', 'Powerful pattern matching', 'Works across entire filesystem trees'],
              limitations: ['Can be slow on very large filesystems', 'Complex expressions may be difficult to construct', 'Default traversal starts from the specified path'],
              professionalUse: 'Forensic artifact discovery, locating log files, finding configuration files, system administration.',
              comparisonWithSimilar: 'Graphical file search tools provide visual interfaces. find remains the standard CLI tool for comprehensive recursive search.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Find all .log files in /var',
                  description: 'Run `find /var -name "*.log"` to find all log files.',
                  purpose: 'Learn basic find searching.',
                },
                {
                  step: 2,
                  title: 'Find all regular files in current directory',
                  description: 'Run `find . -type f` to find all regular files.',
                  purpose: 'Learn -type filtering.',
                },
                {
                  step: 3,
                  title: 'Combine -name and -type',
                  description: 'Run `find /etc -name "*.conf" -type f` to find all .conf files that are regular files.',
                  purpose: 'Learn to combine expressions.',
                },
              ],
              expectedObservations: [
                'The search traverses /var and lists all .log files.',
                'The search lists all regular files in the current directory and subdirectories.',
                'The combined search finds .conf files that are regular files in /etc/.',
              ],
            },
            independentPractice: {
              task: 'Use find to locate all .conf files in /etc. Then use find to locate all regular files (not directories) in your home directory.',
              hints: [
                'Use -name "*.conf" to match configuration files.',
                'Use -type f to match regular files only.',
              ],
            },
            verification: {
              criteria: [
                'You can search for files by name with -name.',
                'You can filter by file type with -type.',
                'You can combine -name and -type expressions.',
              ],
              howToCheck: 'Run the demonstration commands and verify the correct files are found.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting that find searches subdirectories recursively by default.',
                whyItOccurs: 'Beginners may be surprised when find traverses into subdirectories.',
                howToAvoid: 'Remember that find recursively searches by default; use -maxdepth to limit depth if needed.',
              },
              {
                mistake: 'Forgetting to quote the search pattern argument.',
                whyItOccurs: 'Unquoted pattern arguments may be interpreted by the shell.',
                howToAvoid: 'Always quote the search pattern: find /path -name "*.log".',
              },
            ],
            knowledgeReview: {
              questions: [
                'What does the -name flag do?',
                'What does the -type flag do?',
                'Does find search recursively by default?',
              ],
              answers: [
                '-name matches file names using shell patterns (*, ?).',
                '-type specifies the file type (f for regular files, d for directories).',
                'Yes, find recursively searches subdirectories by default.',
              ],
            },
            notesPrompt: 'Document find search patterns you use. Note the recursive behavior and when to use -maxdepth to limit depth.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-01-06-02',
            title: 'Name and Type Pattern Matching',
            moduleId: 'module-01-06-01',
            toolId: 'tool-01-06',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Use find to match files by name patterns and file types.',
              'Use -perm for permission filtering.',
              'Combine -name and -type with other expressions.',
            ],
            theory: 'The -name flag uses shell patterns (*, ?) to match file names. The -type flag specifies file types: f for regular files, d for directories, l for symbolic links. The -perm flag filters by permission bits, using + to match if any of the specified bits are set, and - to match only if all specified bits are set.',
            toolOverview: {
              whatItIs: 'find name and type pattern matching.',
              whyItExists: 'Enables precise file filtering by name and type, essential for locating specific categories of files.',
              problemsItSolves: ['Finding executable scripts', 'Locating configuration files', 'Identifying symbolic links'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Name pattern matching with -name', 'File type specification with -type', 'Permission filtering with -perm'],
              strengths: ['Precise file filtering', 'Combined name and type searching', 'Permission-based filtering'],
              limitations: ['Complex expression combinations can be difficult to construct', 'Permission filtering requires understanding of octal permission bits'],
              professionalUse: 'Finding executable scripts, locating configuration files, identifying symbolic links, forensic artifact discovery.',
              comparisonWithSimilar: 'Graphical file search tools offer visual filtering. find provides comprehensive CLI-based filtering.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Find all executable files in /usr/bin',
                  description: 'Run `find /usr/bin -type f -perm +x` to find all executable regular files.',
                  purpose: 'Learn -type and -perm filtering.',
                },
                {
                  step: 2,
                  title: 'Find all symbolic links in /etc',
                  description: 'Run `find /etc -type l` to find all symbolic links.',
                  purpose: 'Learn -type l for symbolic links.',
                },
                {
                  step: 3,
                  title: 'Find .conf files owned by root',
                  description: 'Run `find /etc -name "*.conf" -user root` to find .conf files owned by root.',
                  purpose: 'Learn -name and -user combining.',
                },
              ],
              expectedObservations: [
                'The search finds all executable regular files in /usr/bin.',
                'The search finds all symbolic links in /etc.',
                'The search finds .conf files owned by the root user.',
              ],
            },
            independentPractice: {
              task: 'Use find to locate all .sh files in /usr/local that are executable and larger than 1KB with the -perm +1k flag combined with -executable and -size +1k.',
              hints: [
                'Use -size +1k for files larger than 1KB.',
                'Use -executable to match executable files.',
                'Use -user root to match files owned by root.',
              ],
            },
            verification: {
              criteria: [
                'You can match files by name with -name.',
                'You can filter by file type with -type.',
                'You can filter by permission with -perm.',
              ],
              howToCheck: 'Run the demonstration commands and verify the correct files are found.',
            },
            commonMistakes: [
              {
                mistake: 'Confusing -perm + (any bit set) with -perm - (all bits set).',
                whyItOccurs: 'The + and - operators have different meanings for permission filtering.',
                howToAvoid: 'Remember: + matches if any specified bit is set; - matches only if all specified bits are set.',
              },
              {
                mistake: 'Forgetting that -perm uses octal permission bits.',
                whyItOccurs: 'Unfamiliarity with octal permission representation (e.g., 755 = rwxr-xr-x).',
                howToAvoid: 'Study Linux permission octal representation: 4=read, 2=write, 1=execute.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What does -type f match?',
                'What does -perm +x match?',
                'How do you find files owned by a specific user?',
              ],
              answers: [
                '-type f matches regular files.',
                '-perm +x matches files where the execute bit is set for any user category.',
                'Use -user username to match files owned by a specific user.',
              ],
            },
            notesPrompt: 'Document find permission filtering patterns you use. Note the difference between + and - operators for -perm.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-01-06-03',
            title: 'Combining Criteria with AND/OR Logic',
            moduleId: 'module-01-06-01',
            toolId: 'tool-01-06',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Use find to combine search criteria with -a (AND) and -o (OR) operators.',
              'Use parentheses for complex boolean expressions.',
              'Construct complex search criteria meeting multiple conditions.',
            ],
            theory: 'The -a operator represents AND (implicit, can be omitted), and -o represents OR. Parentheses group complex boolean expressions. This allows constructing search criteria that meet multiple conditions simultaneously.',
            toolOverview: {
              whatItIs: 'find complex searching with boolean logic.',
              whyItExists: 'Enables comprehensive search criteria that meet multiple conditions simultaneously, essential for forensic investigation and system administration.',
              problemsItSolves: ['Finding files meeting multiple criteria', 'Forensic artifact discovery with multiple conditions', 'System administration with complex file requirements'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['AND logic (-a, implicit)', 'OR logic (-o)', 'Parentheses for grouping'],
              strengths: ['Comprehensive search criteria', 'Forensic investigation capabilities', 'System administration with complex requirements'],
              limitations: ['Complex boolean expressions can be difficult to construct and debug', 'Parentheses are essential for correct operator precedence'],
              professionalUse: 'Finding files meeting multiple criteria (e.g., .log files modified in last 24 hours and owned by a specific user), forensic artifact discovery, system administration with complex file requirements.',
              comparisonWithSimilar: 'Graphical file search tools may offer complex filtering. find\'s boolean logic provides comprehensive CLI-based searching.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Find .log files modified in last 24 hours',
                  description: 'Run `find /var/log -name "*.log" -mtime -1` to find .log files modified within the last 24 hours.',
                  purpose: 'Learn -mtime for time-based searching.',
                },
                {
                  step: 2,
                  title: 'Find .conf files not owned by root',
                  description: 'Run `find /etc -name "*.conf" -a ! -user root` to find .conf files not owned by root.',
                  purpose: 'Learn AND logic (-a) and NOT logic (!).',
                },
                {
                  step: 3,
                  title: 'Combine OR and AND logic',
                  description: 'Run `find /etc \( -name "*.conf" -o -name "*.txt" \) -a -perm +r` to find .conf or .txt files that are readable.',
                  purpose: 'Learn to combine OR and AND logic with parentheses.',
                },
              ],
              expectedObservations: [
                'The search finds .log files modified within the last 24 hours.',
                'The search finds .conf files not owned by root.',
                'The combined search finds .conf or .txt files that are readable.',
              ],
            },
            independentPractice: {
              task: 'Use find to locate all .log files in /var modified within the last 48 hours with -mtime -2, and use -a/!-user to filter by ownership.',
              hints: [
                'Use -mtime -2 for files modified within 48 hours.',
                'Use !-user to negate ownership.',
              ],
            },
            verification: {
              criteria: [
                'You can use -mtime for time-based searching.',
                'You can use -a for AND logic and ! for NOT logic.',
                'You can combine OR and AND logic with parentheses.',
              ],
              howToCheck: 'Run the demonstration commands and verify the correct files are found.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting parentheses around complex boolean expressions.',
                whyItOccurs: 'Operator precedence can lead to unexpected results without proper grouping.',
                howToAvoid: 'Always use parentheses to group complex boolean expressions: \(and\_expr\\) -o \(or\_expr\'.',
              },
              {
                mistake: 'Misunderstanding the precedence of -a (implicit AND) vs. -o (OR).',
                whyItOccurs: 'The implicit -a has higher precedence than -o, which can lead to unexpected results.',
                howToAvoid: 'Always use explicit parentheses to clarify operator precedence.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What does the -a operator do?',
                'What does the -o operator do?',
                'Why are parentheses important in find expressions?',
              ],
              answers: [
                '-a represents AND logic (implicit, can be omitted).',
                '-o represents OR logic.',
                'Parentheses are essential for correct operator precedence and grouping.',
              ],
            },
            notesPrompt: 'Document find boolean logic patterns you use. Always use parentheses to clarify operator precedence.',
            sessionDuration: '75',
            difficulty: 'Beginner',
            },
        ],
      },
    ],
    order: 6,
  },
  {
    id: 'tool-01-07',
    name: 'awk',
    description: 'Advanced text processing and data extraction. Building on basic awk for complex field extraction and report generation.',
    domainId: 'domain-01',
    category: 'Text Analysis',
    color: '#f59e0b',
    difficulty: 'Advanced',
    estimatedSessions: 5,
    modules: [],
    order: 7,
  },
  {
    id: 'tool-01-08',
    name: 'CyberChef',
    description: 'The Swiss Army knife of cybersecurity. Web-based tool for data encoding/decoding, encryption, compression, and analysis of various data formats.',
    domainId: 'domain-01',
    category: 'Analysis',
    color: '#06b6d4',
    difficulty: 'Beginner',
    estimatedSessions: 6,
    modules: [
      {
        id: 'module-01-08-01',
        title: 'CyberChef Operations',
        description: 'Core CyberChef operations and analysis.',
        lessons: [
          {
            id: 'lesson-01-08-01',
            title: 'Introduction to CyberChef',
            moduleId: 'module-01-08-01',
            toolId: 'tool-01-08',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Familiarize yourself with the CyberChef interface.',
              'Perform basic encoding and decoding operations.',
              'Understand CyberChef\'s role in cybersecurity analysis.',
            ],
            theory: 'CyberChef is a web-based open-source tool developed by GCHQ for data analysis. It supports encoding, decoding, encryption, decryption, compression, decompression, and many other data transformation operations through a simple drag-and-drop interface or by building operation chains. It is designed to be accessible to beginners while powerful enough for experts.',
            toolOverview: {
              whatItIs: 'CyberChef is a web-based, open-source cybersecurity analysis tool.',
              whyItExists: 'Provides a user-friendly interface for complex data transformation operations without requiring programming knowledge. Essential for quick analysis of data formats, encoding, and encryption.',
              problemsItSolves: ['Quick analysis of data formats', 'Encoding and decoding without programming', 'Encryption and decryption experimentation'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Drag-and-drop interface', 'Operation chains', 'Support for hundreds of algorithms', 'No installation required'],
              strengths: ['Ease of use', 'No installation required', 'Supports a wide range of algorithms', 'Educational and professional use'],
              limitations: ['Web-based requires internet connection', 'Limited to supported algorithms', 'Not suitable for scripting or automation compared to command-line tools'],
              professionalUse: 'Quick data analysis, encoding/decoding demonstrations, encryption exploration, educational presentations.',
              comparisonWithSimilar: 'Command-line tools like openssl, base64, and hashlib provide similar functionality but require knowledge of command-line syntax. CyberChef offers a visual, no-code alternative.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Access CyberChef',
                  description: 'Open the CyberChef web interface at gchq.github.io/CyberChef/.',
                  purpose: 'Familiarize yourself with the CyberChef interface.',
                },
                {
                  step: 2,
                  title: 'Base64 encode',
                  description: 'Enter "Hello World" in the input field, add a Base64 encode operation, and observe the output.',
                  purpose: 'Learn basic encoding.',
                },
                {
                  step: 3,
                  title: 'Base64 decode',
                  description: 'Paste the encoded output into the input, add a Base64 decode operation, and observe the original text.',
                  purpose: 'Learn basic decoding.',
                },
              ],
              expectedObservations: [
                'The CyberChef interface is accessible via a web browser.',
                'Base64 encoding transforms "Hello World" into a Base64 string.',
                'Base64 decoding returns the original text.',
              ],
            },
            independentPractice: {
              task: 'Open CyberChef, encode the text "Cybersecurity" to Base64, then decode it back to the original text.',
              hints: [
                'Use the "Add operation" dropdown to find Base64 encode/decode.',
                'The input field is on the left, operations are added in the middle, and the output appears on the right.',
              ],
            },
            verification: {
              criteria: [
                'You can access the CyberChef web interface.',
                'You can perform Base64 encoding and decoding.',
                'You can understand CyberChef\'s role in cybersecurity analysis.',
              ],
              howToCheck: 'Access CyberChef, encode and decode a test string, and verify the output.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting that CyberChef is web-based and requires internet connection.',
                whyItOccurs: 'Users may attempt to use CyberChef offline or in restricted environments.',
                howToAvoid: 'Ensure internet access is available, or use command-line tools for offline encoding/decoding.',
              },
              {
                mistake: 'Misinterpreting the output format; Base64 strings include padding characters.',
                whyItOccurs: 'Base64 strings include padding characters (=) at the end.',
                howToAvoid: 'Familiarize yourself with Base64 output format, including padding.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is CyberChef and who developed it?',
                'How does Base64 encoding work in CyberChef?',
                'What are the main strengths of CyberChef?',
              ],
              answers: [
                'CyberChef is a web-based open-source cybersecurity analysis tool developed by GCHQ.',
                'Base64 encoding transforms text to a Base64 string; decoding returns the original text.',
                'Strengths include ease of use, no installation requirement, and support for a wide range of algorithms.',
              ],
            },
            notesPrompt: 'Document CyberChef operations you use. Note the difference between web-based and command-line tools for encoding/decoding.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-01-08-02',
            title: 'Chaining Operations',
            moduleId: 'module-01-08-01',
            toolId: 'tool-01-08',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Create operation chains to perform multi-step data transformation.',
              'Understand the order of operations in CyberChef.',
              'Combine multiple operations for complex analysis.',
            ],
            theory: 'CyberChef operations are chained together in the order they are added. Each operation takes the output of the previous operation as its input. The order of operations is crucial for achieving the desired result. Users can drag operations to rearrange the chain.',
            toolOverview: {
              whatItIs: 'CyberChef operation chaining.',
              whyItExists: 'Allows complex multi-step data transformation by stringing together simple operations.',
              problemsItSolves: ['Multi-step data analysis', 'Complex encoding/decoding sequences', 'Combining multiple transformations'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Operation ordering', 'Drag-and-drop reordering', 'Output of each operation visible'],
              strengths: ['Visual chaining of operations', 'Easy to understand and modify', 'Flexible combination of algorithms'],
              limitations: ['Chain length can become unwieldy', 'Performance may degrade with very long chains'],
              professionalUse: 'Complex data analysis workflows, multi-step encryption/decryption demonstrations, educational presentations.',
              comparisonWithSimilar: 'Command-line pipelines provide similar functionality but require knowledge of command syntax and piping. CyberChef offers a visual, no-code alternative.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create a simple chain',
                  description: 'Add a Base64 encode operation, then add a Base64 decode operation to reverse it.',
                  purpose: 'Learn to create operation chains.',
                },
                {
                  step: 2,
                  title: 'Add a Hex operation',
                  description: 'Add a Hex operation after the Base64 decode to further transform the output.',
                  purpose: 'Learn to add multiple operations.',
                },
                {
                  step: 3,
                  title: 'Rearrange operations',
                  description: 'Drag the operations to change their order and observe how the output changes.',
                  purpose: 'Learn to reorder operations.',
                },
              ],
              expectedObservations: [
                'The chain first encodes, then decodes, returning to the original text.',
                'Adding a Hex operation further transforms the output.',
                'Dragging operations changes their order, changing the output.',
              ],
            },
            independentPractice: {
              task: 'Create a chain that first encodes "test" to Base64, then decodes it back to "test". Then add a Hex operation and observe the final output.',
              hints: [
                'Use the "Add operation" dropdown to find Base64 encode/decode and Hex operations.',
                'Drag operations to rearrange their order.',
              ],
            },
            verification: {
              criteria: [
                'You can create a simple operation chain.',
                'You can reorder operations and observe how the output changes.',
                'You understand the importance of operation order.',
              ],
              howToCheck: 'Create a chain, rearrange operations, and verify the output changes as expected.',
            },
            commonMistakes: [
              {
                mistake: 'Not understanding that operation order matters.',
                whyItOccurs: 'The output of each operation becomes the input of the next; changing the order changes the final result.',
                howToAvoid: 'Always consider the effect of each operation\'s position in the chain.',
              },
              {
                mistake: 'Forgetting that the output of one operation is the input of the next.',
                whyItOccurs: 'Beginners may expect all operations to act on the original input.',
                howToAvoid: 'Remember that each operation takes the previous operation\'s output as its input.',
              },
            ],
            knowledgeReview: {
              questions: [
                'Why does the order of operations matter in CyberChef?',
                'How do you rearrange operations?',
                'What is the effect of changing the order of operations?',
              ],
              answers: [
                'The output of each operation becomes the input of the next; changing the order changes the final result.',
                'Drag operations up or down to rearrange them.',
                'Changing the order changes the final output, as each operation transforms the result of the previous one.',
              ],
            },
            notesPrompt: 'Document operation chains you create. Note how the order of operations affects the final result.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-01-08-03',
            title: 'Encryption and Hashing',
            moduleId: 'module-01-08-01',
            toolId: 'tool-01-08',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use CyberChef for encryption and hashing operations.',
              'Understand the difference between encryption and hashing.',
              'Perform common encryption and hashing algorithms.',
            ],
            theory: 'CyberChef supports various encryption algorithms (AES, DES, etc.) and hashing algorithms (MD5, SHA-256, etc.). Encryption is reversible with a key, while hashing is a one-way function that produces a fixed-size hash value from data of any size. Understanding the difference is crucial for cybersecurity analysis.',
            toolOverview: {
              whatItIs: 'CyberChef encryption and hashing capabilities.',
              whyItExists: 'Provides a visual interface for experimenting with and understanding encryption and hashing algorithms.',
              problemsItSolves: ['Experimenting with encryption algorithms', 'Understanding the difference between encryption and hashing', ' generating hash values for file integrity checks'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Support for AES, DES, RSA, and other encryption algorithms', 'Support for MD5, SHA-1, SHA-256, and other hashing algorithms', 'Key configuration for encryption'],
              strengths: ['Visual interface for algorithm experimentation', 'No programming required', 'Supports widely-used algorithms'],
              limitations: ['Web-based requires internet connection', 'May not support all algorithm variants', 'Not suitable for production encryption compared to dedicated tools'],
              professionalUse: 'Educational demonstrations of encryption and hashing, algorithm comparison, hash value generation for file integrity checks.',
              comparisonWithSimilar: 'Command-line tools like openssl and sha256sum provide similar functionality but require knowledge of command-line syntax. CyberChef offers a visual, no-code alternative.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Encrypt with AES',
                  description: 'Use CyberChef to encrypt "Hello World" with AES-256 and a key of your choice.',
                  purpose: 'Learn encryption.',
                },
                {
                  step: 2,
                  title: 'Hash with SHA-256',
                  description: 'Enter "Hello World" and add a SHA-256 hash operation to see the hash value.',
                  purpose: 'Learn hashing.',
                },
              ],
              expectedObservations: [
                'AES encryption produces ciphertext that can be decrypted with the same key.',
                'SHA-256 produces a fixed-size hash value (64 hex characters) from "Hello World".',
              ],
            },
            independentPractice: {
              task: 'Use CyberChef to encrypt "Hello World" with AES-256 and a key "secretkey123". Then hash "Hello World" with SHA-256 and compare the output to known SHA-256 values.',
              hints: [
                'Use the "Length" parameter for AES key size.',
                'The SHA-256 hash should be 64 hex characters long.',
              ],
            },
            verification: {
              criteria: [
                'You can encrypt text using CyberChef.',
                'You can hash text using CyberChef.',
                'You understand the difference between encryption and hashing.',
              ],
              howToCheck: 'Perform encryption and hashing operations and verify the output.',
            },
            commonMistakes: [
              {
                mistake: 'Confusing encryption with hashing; encryption is reversible, hashing is not.',
                whyItOccurs: 'Both produce output that looks like random data, but only encryption can be reversed with the correct key.',
                howToAvoid: 'Remember: encryption requires a key and can be decrypted; hashing is one-way and produces a fixed-size hash.',
              },
              {
                mistake: 'Using a weak key for AES encryption.',
                whyItOccurs: 'Short or predictable keys reduce encryption security.',
                howToAvoid: 'Use strong, random keys for encryption demonstrations.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the difference between encryption and hashing?',
                'What algorithms does CyberChef support for encryption?',
                'What is the output length of SHA-256?',
              ],
              answers: [
                'Encryption is reversible with a key; hashing is a one-way function.',
                'AES, DES, RSA, and other algorithms.',
                'SHA-256 produces a 64-character hex hash.',
              ],
            },
            notesPrompt: 'Document encryption and hashing operations you use. Note the difference between encryption and hashing, and the importance of key security.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-01-08-04',
            title: 'Compression and Decompression',
            moduleId: 'module-01-08-01',
            toolId: 'tool-01-08',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use CyberChef for compression and decompression operations.',
              'Understand different compression algorithms.',
              'Perform common compression operations.',
            ],
            theory: 'CyberChef supports various compression algorithms including gzip, deflate, bzip2, and zlib. Compression reduces the size of data, while decompression restores the original data. Different algorithms offer different compression ratios and speed trade-offs.',
            toolOverview: {
              whatItIs: 'CyberChef compression and decompression capabilities.',
              whyItExists: 'Provides a visual interface for experimenting with compression algorithms and understanding their effects.',
              problemsItSolves: ['Reducing file sizes for transmission', 'Analyzing compressed data formats', 'Understanding compression trade-offs'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['gzip', 'deflate', 'bzip2', 'zlib compression algorithms', 'Compression ratio display'],
              strengths: ['Visual comparison of compression algorithms', 'Ease of use', 'Supports widely-used algorithms'],
              limitations: ['Web-based requires internet connection', 'May not support all compression formats', 'Compression ratio varies by data type'],
              professionalUse: 'File size reduction analysis, compressed format examination, data transmission optimization studies.',
              comparisonWithSimilar: 'Command-line tools like gzip, zip, and tar provide similar functionality but require knowledge of command-line syntax. CyberChef offers a visual, no-code alternative.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Compress with gzip',
                  description: 'Use CyberChef to compress a sample text and observe the compression ratio.',
                  purpose: 'Learn gzip compression.',
                },
                {
                  step: 2,
                  title: 'Decompress',
                  description: 'Use CyberChef to decompress the compressed output and restore the original text.',
                  purpose: 'Learn decompression.',
                },
                {
                  step: 3,
                  title: 'Compare compression algorithms',
                  description: 'Use different algorithms (gzip, deflate, bzip2) on the same data and compare the resulting sizes.',
                  purpose: 'Learn algorithm comparison.',
                },
              ],
              expectedObservations: [
                'The compressed output is smaller than the original.',
                'Decompression restores the original text.',
                'Different algorithms produce different compression ratios.',
              ],
            },
            independentPractice: {
              task: 'Use CyberChef to compress a sample paragraph using gzip, deflate, and bzip2, and compare the resulting sizes. Then decompress the gzip output to verify it restores the original text.',
              hints: [
                'Each algorithm has its own operation in CyberChef.',
                'The compression ratio is displayed alongside the output.',
              ],
            },
            verification: {
              criteria: [
                'You can compress data using CyberChef.',
                'You can decompress data using CyberChef.',
                'You can compare compression algorithms.',
              ],
              howToCheck: 'Perform compression and decompression operations and verify the output and ratios.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting that compression may not reduce size for already compressed or random data.',
                whyItOccurs: 'Compression algorithms work best on data with repetitive patterns; random or already-compressed data may not reduce in size.',
                howToAvoid: 'Test compression on various data types to understand the trade-offs.',
              },
              {
                mistake: 'Forgetting to decompress before further processing.',
                whyItOccurs: 'If compressed data is used without decompression, it may cause errors in subsequent operations.',
                howToAvoid: 'Always decompress data before performing operations that require original content.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What compression algorithms does CyberChef support?',
                'How does compression ratio vary by data type?',
                'Why might compression not reduce size for certain data?',
              ],
              answers: [
                'CyberChef supports gzip, deflate, bzip2, and zlib.',
                'Compression ratio depends on the data\'s repetitive patterns; random data may not compress.',
                'Compression reduces size for data with patterns; random or encrypted data may not compress.',
              ],
            },
            notesPrompt: 'Document compression operations you use. Note the compression ratios for different data types and algorithms.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-01-08-05',
            title: 'Regex Pattern Matching',
            moduleId: 'module-01-08-01',
            toolId: 'tool-01-08',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use CyberChef\'s regex operation for pattern matching.',
              'Understand basic regex syntax supported by CyberChef.',
              'Apply regex to extract or transform specific data patterns.',
            ],
            theory: 'CyberChef supports regular expression pattern matching through its regex operation. This allows matching, extracting, and transforming data based on complex patterns. CyberChef\'s regex supports common meta-characters and quantifiers similar to those in programming languages.',
            toolOverview: {
              whatItIs: 'CyberChef regex pattern matching.',
              whyItExists: 'Provides a visual interface for experimenting with regular expressions without programming.',
              problemsItSolves: ['Pattern matching and extraction', 'Data transformation based on regex patterns', 'Complex text analysis without programming'],
              domainBelongsTo: 'Security Fundamentals & Linux',
              majorFeatures: ['Regex pattern matching', 'Extract groups', 'Replace matched patterns'],
              strengths: ['Visual regex experimentation', 'No programming required', 'Supports common regex syntax'],
              limitations: ['Web-based regex may differ slightly from programming language regex', 'Complex regex patterns may be difficult to construct in the UI'],
              professionalUse: 'Pattern analysis in cybersecurity data, extracting IOCs (Indicators of Compromise), text transformation for analysis.',
              comparisonWithSimilar: 'Programming languages like Python (re module) or JavaScript (RegExp object) provide regex support but require coding. CyberChef offers a visual, no-code alternative.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Regex pattern matching',
                  description: 'Use CyberChef\'s regex operation to find patterns matching ".*\\.log$" to identify log files.',
                  purpose: 'Learn regex pattern matching.',
                },
                {
                  step: 2,
                  title: 'Extract groups',
                  description: 'Use CyberChef\'s regex with capture groups to extract specific parts of a match.',
                  purpose: 'Learn to extract groups.',
                },
                {
                  step: 3,
                  title: 'Replace matched patterns',
                  description: 'Use CyberChef\'s regex replace operation to transform data based on regex patterns.',
                  purpose: 'Learn regex replace.',
                },
              ],
              expectedObservations: [
                'The regex operation identifies lines matching the pattern .*\\.log$.',
                'Capture groups allow extracting specific parts of the match.',
                'The regex replace operation transforms data based on the pattern.',
              ],
            },
            independentPractice: {
              task: 'Use CyberChef\'s regex operation to find strings matching the pattern of IP addresses (e.g., \\d+\\.\\d+\\.\\d+\\.\\d+). Then use the regex replace operation to mask the last octet of IP addresses.',
              hints: [
                'Use \\d for digits and + for one or more repetitions.',
                'Use capture groups and replacement patterns to mask parts of the match.',
              ],
            },
            verification: {
              criteria: [
                'You can use CyberChef\'s regex operation for pattern matching.',
                'You can extract groups from matches.',
                'You can use regex replace to transform data.',
              ],
              howToCheck: 'Use CyberChef\'s regex operations to match and transform test strings.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting that CyberChef\'s regex syntax may differ slightly from programming language regex.',
                whyItOccurs: 'UI-based regex may have limitations or differences from programming language regex.',
                howToAvoid: 'Familiarize yourself with CyberChef\'s regex documentation and test on simple cases first.',
              },
              {
                mistake: 'Misusing capture groups in the replace operation.',
                whyItOccurs: 'The replace operation syntax for capture groups may differ from programming languages.',
                howToAvoid: 'Familiarize yourself with CyberChef\'s replace operation syntax for capture groups.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What regex syntax does CyberChef support?',
                'How do you extract groups in CyberChef?',
                'How does regex replace work in CyberChef?',
              ],
              answers: [
                'CyberChef supports common regex meta-characters and quantifiers similar to programming languages.',
                'Capture groups are referenced in the replace operation using $1, $2, etc.',
                'The replace operation uses the matched pattern and capture groups to construct the replacement text.',
              ],
            },
            notesPrompt: 'Document regex operations you use. Note any differences between CyberChef regex and programming language regex.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
        ],
      },
    ],
    order: 8,
  },
]

// Domain 02 Tools
domain02.tools = [
  {
    id: 'tool-02-01',
    name: 'Wireshark',
    description: 'The world\'s foremost network protocol analyzer. Inspect detailed packet data, analyze hundreds of protocols, and examine network traffic at the deepest level.',
    domainId: 'domain-02',
    category: 'Packet Analysis',
    color: '#ec4899',
    difficulty: 'Beginner',
    estimatedSessions: 15,
    modules: [
      {
        id: 'module-02-01-01',
        title: 'Packet Analysis Fundamentals',
        description: 'Introduction to network packet analysis using Wireshark.',
        lessons: [
          {
            id: 'lesson-02-01-01',
            title: 'Packet Analysis Fundamentals',
            moduleId: 'module-02-01-01',
            toolId: 'tool-02-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Understand the basics of network packet analysis.',
              'Identify common network protocols in packet captures.',
              'Use Wireshark to capture and inspect traffic.',
            ],
            theory: 'Network packet analysis is the process of intercepting and logging traffic that passes over a digital network. Wireshark is the most widely used network protocol analyzer, allowing security professionals to examine packet details, understand protocol behavior, and identify security issues. A packet is the fundamental unit of data transmission in a network, containing a payload and headers for source/destination addressing, protocol type, and other control information.',
            toolOverview: {
              whatItIs: 'Wireshark is the world\'s foremost network protocol analyzer.',
              whyItExists: 'Provides a powerful, intuitive interface for inspecting detailed packet data and analyzing network traffic at the deepest level.',
              problemsItSolves: ['Identifying network performance issues', 'Diagnosing connectivity problems', 'Detecting security threats in network traffic'],
              domainBelongsTo: 'Network Security & Traffic Analysis',
              majorFeatures: ['Packet browsing', 'Protocol hierarchy diagrams', 'Coloring rules', 'Filtering and searching', 'Statistics and analysis'],
              strengths: ['Comprehensive protocol support', 'Intuitive interface', 'Powerful filtering and search capabilities'],
              limitations: ['Resource-intensive', 'Steep learning curve for advanced features', 'Can be overwhelming for beginners'],
              professionalUse: 'Network troubleshooting, security analysis, incident investigation, protocol development.',
              comparisonWithSimilar: 'Tcpdump is a command-line equivalent. Wireshark provides a graphical interface with more visual analysis capabilities.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Start a capture',
                  description: 'Launch Wireshark and select the appropriate network interface to capture traffic.',
                  purpose: 'Learn to start a packet capture.',
                },
                {
                  step: 2,
                  title: 'Filter http traffic',
                  description: 'Use the display filter http to show only HTTP traffic.',
                  purpose: 'Learn to apply display filters.',
                },
                {
                  step: 3,
                  title: 'Inspect a packet',
                  description: 'Select a packet in the list pane and view its details in the packet details pane.',
                  purpose: 'Learn to inspect packet details.',
                },
              ],
              expectedObservations: [
                'The capture begins on the selected interface.',
                'HTTP traffic is filtered and displayed.',
                'Packet details include source/destination IP, protocol, and payload.',
              ],
            },
            independentPractice: {
              task: 'Start a Wireshark capture on your local interface for 30 seconds, apply the http filter, and identify the source and destination IPs of the first HTTP request.',
              hints: [
                'Use the interface selection dropdown to choose the correct network interface.',
                'Type http in the display filter bar and press Enter.',
              ],
            },
            verification: {
              criteria: [
                'You can start a packet capture in Wireshark.',
                'You can apply the http display filter.',
                'You can identify the source and destination IPs of an HTTP request.',
              ],
              howToCheck: 'Start a capture, apply the filter, and verify the correct packets are shown.',
            },
            commonMistakes: [
              {
                mistake: 'Selecting the wrong network interface for capture.',
                whyItOccurs: 'Capture may not show traffic if the wrong interface is selected, especially on systems with multiple interfaces (e.g., Wi-Fi and Ethernet).',
                howToAvoid: 'Use `ip addr` or `ifconfig` to list available interfaces and select the one connected to the network you want to monitor.',
              },
              {
                mistake: 'Overusing display filters at the start of a capture, potentially missing important traffic.',
                whyItOccurs: 'Applying filters before or during capture can limit what is captured.',
                howToAvoid: 'Capture first, then apply filters for analysis. Use capture filters (the BPF filter field) to reduce capture volume if needed.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of Wireshark?',
                'How do you select a network interface for capture?',
                'How do you apply a display filter?',
              ],
              answers: [
                'Wireshark is a network protocol analyzer for inspecting detailed packet data.',
                'Use the interface selection dropdown to choose the network interface for capture.',
                'Type the filter expression in the display filter bar and press Enter.',
              ],
            },
            notesPrompt: 'Document capture settings, filter expressions, and notable packets observed. Note the interface used and any interesting findings.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-02-01-02',
            title: 'Capture Concepts',
            moduleId: 'module-02-01-01',
            toolId: 'tool-02-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Understand capture duration, packet limits, and saving captures.',
              'Configure capture options for specific needs.',
              'Save and open packet capture files.',
            ],
            theory: 'Wireshark captures live network traffic and stores it in capture files (pcap format). Key capture options include duration, packet count, and write options. Captured traffic can be saved for later analysis and opened from previously saved pcap files.',
            toolOverview: {
              whatItIs: 'Capture configuration and file management in Wireshark.',
              whyItExists: 'Allows control over what and how much traffic is captured, and enables saving and loading captures for later analysis.',
              problemsItSolves: ['Managing capture volume', 'Saving traffic for later analysis', 'Sharing captures with colleagues'],
              domainBelongsTo: 'Network Security & Traffic Analysis',
              majorFeatures: ['Capture duration and packet count', 'Write options (pcap format)', 'Save and open captures'],
              strengths: ['Flexible capture options', 'Standard pcap format compatibility', 'Easy save/load functionality'],
              limitations: ['Large captures can consume significant disk space', 'Complex capture options may be overwhelming'],
              professionalUse: 'Live traffic monitoring, saving evidence for incident response, sharing captures for collaborative analysis.',
              comparisonWithSimilar: 'Tcpdump can capture and save traffic via the command line. Wireshark provides a graphical interface for capture configuration and management.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Configure capture options',
                  description: 'In Wireshark\'s capture options, set the capture to stop after 10,000 packets or 60 seconds.',
                  purpose: 'Learn to configure capture options.',
                },
                {
                  step: 2,
                  title: 'Save the capture',
                  description: 'After capturing, use File > Save As to save the capture as capture.pcap.',
                  purpose: 'Learn to save captures.',
                },
                {
                  step: 3,
                  title: 'Open a saved capture',
                  description: 'Use File > Open to open the previously saved capture.pcap file.',
                  purpose: 'Learn to open saved captures.',
                },
              ],
              expectedObservations: [
                'The capture stops after the specified condition is met.',
                'The capture is saved as a .pcap file.',
                'The saved capture can be opened and analyzed later.',
              ],
            },
            independentPractice: {
              task: 'Start a capture configured to stop after 5,000 packets. Save the capture as capture.pcap, then close Wireshark and reopen the capture file.',
              hints: [
                'Use the "Stop capture after X packets" option in the capture options.',
                'Use File > Save As and note the filename.',
                'Use File > Open to reopen saved captures.',
              ],
            },
            verification: {
              criteria: [
                'You can configure capture options to stop after a specific condition.',
                'You can save a capture as a .pcap file.',
                'You can open a previously saved capture.',
              ],
              howToCheck: 'Configure and start a capture, save it, close Wireshark, and reopen the saved file.',
            },
            commonMistakes: [
              {
                mistake: 'Saving captures with large packet counts without considering disk space.',
                whyItOccurs: 'Large pcap files can consume significant disk space.',
                howToAvoid: 'Monitor disk space and consider using capture filters to reduce captured volume.',
              },
              {
                mistake: 'Forgetting that .pcap is the standard format; other formats may not be compatible.',
                whyItOccurs: 'Wireshark primarily uses the pcap format for captures.',
                howToAvoid: 'Save captures with the .pcap extension for maximum compatibility.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What format are Wireshark captures saved in?',
                'How do you stop a capture after a specific condition?',
                'How do you open a saved capture?',
              ],
              answers: [
                'Wireshark captures are saved in pcap format.',
                'Use the "Stop capture after X packets" or "Stop capture after X seconds" option.',
                'Use File > Open to open saved captures.',
              ],
            },
            notesPrompt: 'Document capture settings, filename, and any notable findings. Note the disk space impact of large captures.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-02-01-03',
            title: 'TCP and UDP Traffic Interpretation',
            moduleId: 'module-02-01-01',
            toolId: 'tool-02-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Interpret TCP and UDP traffic in Wireshark.',
              'Understand TCP handshake and UDP fundamentals.',
              'Identify source and destination ports.',
            ],
            theory: 'TCP (Transmission Control Protocol) and UDP (User Datagram Protocol) are the primary transport layer protocols. TCP provides reliable, connection-oriented communication with a three-way handshake. UDP provides connectionless, faster communication without reliability guarantees. Wireshark displays source and destination ports, sequence numbers, and other transport layer details.',
            toolOverview: {
              whatItIs: 'TCP and UDP traffic analysis in Wireshark.',
              whyItExists: 'Transport layer protocols are fundamental to understanding network communication. Analyzing their behavior is essential for network troubleshooting and security.',
              problemsItSolves: ['Understanding connection establishment', 'Identifying port usage', 'Diagnosing transport layer issues'],
              domainBelongsTo: 'Network Security & Traffic Analysis',
              majorFeatures: ['TCP three-way handshake visualization', 'UDP protocol detection', 'Source/destination port identification'],
              strengths: ['Detailed transport layer analysis', 'Port identification', 'Handshake visualization'],
              limitations: ['May not decode application-layer protocols without additional configuration', 'Complex enterprise environments may have encrypted traffic'],
              professionalUse: 'Network troubleshooting, identifying port usage, security analysis of transport layer protocols.',
              comparisonWithSimilar: 'Netstat provides connection statistics. Wireshark provides detailed packet-level analysis of transport layer protocols.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Identify TCP handshake',
                  description: 'Look for SYN, SYN-ACK, and ACK packets in the capture to identify a TCP connection establishment.',
                  purpose: 'Learn to recognize the TCP handshake.',
                },
                {
                  step: 2,
                  title: 'Identify UDP traffic',
                  description: 'Look for UDP packets and identify source and destination ports.',
                  purpose: 'Learn to identify UDP traffic.',
                },
                {
                  step: 3,
                  title: 'Examine port numbers',
                  description: 'Select a TCP or UDP packet and view the source and destination ports in the packet details.',
                  purpose: 'Learn to examine port numbers.',
                },
              ],
              expectedObservations: [
                'SYN, SYN-ACK, and ACK packets are visible in the packet list.',
                'UDP packets are identified with source and destination ports.',
                'Port numbers are visible in the packet details pane.',
              ],
            },
            independentPractice: {
              task: 'Start a capture, look for TCP three-way handshake packets (SYN, SYN-ACK, ACK), and identify the source and destination ports of a UDP packet.',
              hints: [
                'Look for the SYN flag in the packet details.',
                'UDP packets have both source and destination ports visible.',
              ],
            },
            verification: {
              criteria: [
                'You can identify TCP handshake packets.',
                'You can identify UDP traffic and ports.',
                'You can examine port numbers in packet details.',
              ],
              howToCheck: 'Start a capture, identify the TCP handshake and a UDP packet with ports, and verify the correct identification.',
            },
            commonMistakes: [
              {
                mistake: 'Confusing TCP and UDP port numbers; well-known ports (e.g., 80 for HTTP, 53 for DNS) are frequently encountered.',
                whyItOccurs: 'Well-known ports are standard and frequently seen, leading to confusion between TCP and UDP usage.',
                howToAvoid: 'Memorize common well-known ports and associate them with their typical protocols.',
              },
              {
                mistake: 'Overlooking the importance of the port numbers in the context of network security.',
                whyItOccurs: 'Ports can indicate services running on a system, which may be vulnerable or misconfigured.',
                howToAvoid: 'Always consider the security implications of open or unusual ports.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What are the three steps of the TCP handshake?',
                'How do you identify UDP traffic in Wireshark?',
                'What are some well-known port numbers?',
              ],
              answers: [
                'The three steps are SYN, SYN-ACK, and ACK.',
                'UDP packets are identified by their protocol type and have source/destination ports visible.',
                'Well-known ports include 80 (HTTP), 53 (DNS), 22 (SSH), and 443 (HTTPS).',
              ],
            },
            notesPrompt: 'Document TCP handshake observations and UDP port numbers encountered. Note any well-known ports seen during capture.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-02-01-04',
            title: 'DNS Traffic Analysis',
            moduleId: 'module-02-01-01',
            toolId: 'tool-02-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Analyze DNS traffic using Wireshark.',
              'Resolve domain names from DNS queries and responses.',
              'Identify DNS-related security issues.',
            ],
            theory: 'The Domain Name System (DNS) is essential for translating human-readable domain names to IP addresses. DNS traffic often flows unencrypted, making it visible and analyzable. Wireshark can decode DNS queries and responses, revealing domain names, IP addresses, and potential security issues such as DNS tunneling or cache poisoning.',
            toolOverview: {
              whatItIs: 'DNS traffic analysis in Wireshark.',
              whyItExists: 'DNS is fundamental to network operations, and its analysis is critical for security. Unencrypted DNS traffic reveals valuable information about network behavior and potential threats.',
              problemsItSolves: ['Identifying domain names being accessed', 'Detecting DNS-based attacks', 'Understanding network browsing habits'],
              domainBelongsTo: 'Network Security & Traffic Analysis',
              majorFeatures: ['DNS query/response decoding', 'Domain name resolution', 'Detection of DNS anomalies'],
              strengths: ['Decodes DNS packets automatically', 'Reveals domain names and IP addresses', 'Helps detect DNS tunneling and cache poisoning'],
              limitations: ['Encrypted DNS (DNS over HTTPS/TLS) limits visibility', 'DNS traffic may be fragmented or truncated'],
              professionalUse: 'Threat intelligence gathering, DNS tunneling detection, network monitoring, incident investigation.',
              comparisonWithSimilar: 'dnswatch and dig are command-line DNS tools. Wireshark provides visual, detailed packet-level analysis.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Decode a DNS query',
                  description: 'In Wireshark, find a DNS query and expand the DNS details to see the query name.',
                  purpose: 'Learn to decode DNS queries.',
                },
                {
                  step: 2,
                  title: 'Identify the response',
                  description: 'Find the corresponding DNS response and examine the answer section for the resolved IP address.',
                  purpose: 'Learn to decode DNS responses.',
                },
              ],
              expectedObservations: [
                'The DNS query name is visible in the details.',
                'The response\'s answer section contains the resolved IP address.',
              ],
            },
            independentPractice: {
              task: 'Start a capture, find a DNS query, identify the domain name being queried, and then find the corresponding response with the resolved IP address.',
              hints: [
                'Look for UDP packets to/from port 53 (DNS).',
                'Expand the DNS details in the packet details pane.',
              ],
            },
            verification: {
              criteria: [
                'You can decode a DNS query and identify the domain name.',
                'You can find the corresponding DNS response with the resolved IP address.',
              ],
              howToCheck: 'Start a capture, find a DNS query, identify the domain name and resolved IP, and verify the correct identification.',
            },
            commonMistakes: [
              {
                mistake: 'Overlooking encrypted DNS (DoH/DNS over TLS), which limits visibility.',
                whyItOccurs: 'Encrypted DNS protocols prevent Wireshark from decoding the domain name.',
                howToAvoid: 'Be aware that encrypted DNS limits analysis; use complementary tools for DNS over HTTPS/TLS.',
              },
              {
                mistake: 'Failing to filter for UDP port 53, resulting in excessive unrelated traffic.',
                whyItOccurs: 'DNS typically uses UDP port 53, but may also use TCP.',
                howToAvoid: 'Use the display filter udp.port == 53 to focus on DNS traffic.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of DNS?',
                'What port does DNS typically use?',
                'What can Wireshark reveal about DNS traffic?',
              ],
              answers: [
                'DNS translates human-readable domain names to IP addresses.',
                'DNS typically uses UDP port 53.',
                'Wireshark can decode DNS queries/responses, revealing domain names and IP addresses, and detect DNS anomalies.',
              ],
            },
            notesPrompt: 'Document domain names queried, resolved IP addresses, and any DNS anomalies observed. Note if encrypted DNS was detected.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-02-01-13',
            title: 'HTTP and HTTPS Traffic Analysis',
            moduleId: 'module-02-01-01',
            toolId: 'tool-02-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Analyze HTTP and HTTPS traffic in Wireshark.',
              'Understand HTTP request/response structure.',
              'Identify security issues in HTTP traffic.',
            ],
            theory: 'HTTP (Hypertext Transfer Protocol) is the foundation of data communication for the World Wide Web. HTTPS is HTTP over TLS/SSL, providing encrypted communication. Wireshark can decode HTTP traffic, revealing request methods, URLs, headers, and response codes. HTTPS traffic encryption limits visibility, but Wireshark can still show TLS handshake details.',
            toolOverview: {
              whatItIs: 'HTTP and HTTPS traffic analysis in Wireshark.',
              whyItExists: 'HTTP is the foundation of web traffic, and its analysis is essential for understanding web application behavior and security.',
              problemsItSolves: ['Identifying web application issues', 'Detecting security vulnerabilities in HTTP', 'Understanding user browsing behavior'],
              domainBelongsTo: 'Network Security & Traffic Analysis',
              majorFeatures: ['HTTP request/response decoding', 'URL and header analysis', 'Status code display'],
              strengths: ['Decodes HTTP traffic automatically', 'Reveals request methods and URLs', 'Displays status codes and headers'],
              limitations: ['HTTPS encryption limits visibility of packet content', 'HTTP/2 and HTTP/3 may require additional configuration'],
              professionalUse: 'Web application analysis, security vulnerability detection, understanding user behavior, incident investigation.',
              comparisonWithSimilar: 'Browser developer tools provide similar functionality. Wireshark offers network-level packet analysis complementary to application-level tools.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Follow HTTP traffic',
                  description: 'Use Wireshark\'s Follow > HTTP Stream feature to see the entire HTTP request and response.',
                  purpose: 'Learn to follow HTTP streams.',
                },
                {
                  step: 2,
                  title: 'Examine HTTP response code',
                  description: 'Identify the HTTP status code (e.g., 200 OK, 404 Not Found) in the packet details.',
                  purpose: 'Learn to examine HTTP status codes.',
                },
              ],
              expectedObservations: [
                'The HTTP stream shows the request method, URL, and headers.',
                'The response code is visible (e.g., 200 for success).',
              ],
            },
            independentPractice: {
              task: 'Start a capture, follow an HTTP stream to see the request and response, and identify the HTTP status code of the response.',
              hints: [
                'Use Follow > HTTP Stream from the menu.',
                'Look for the status line in the HTTP response.',
              ],
            },
            verification: {
              criteria: [
                'You can follow an HTTP stream.',
                'You can identify the HTTP status code.',
              ],
              howToCheck: 'Start a capture, follow an HTTP stream, and verify the correct status code is identified.',
            },
            commonMistakes: [
              {
                mistake: 'Trying to follow HTTPS streams; encryption limits visibility.',
                whyItOccurs: 'HTTPS traffic is encrypted, and Wireshark cannot decode the content without the TLS keys.',
                howToAvoid: 'Focus on HTTP traffic for analysis; use TLS key logging or complementary tools for HTTPS analysis.',
              },
              {
                mistake: 'Misinterpreting 301/302 redirects as errors.',
                whyItOccurs: 'Redirect codes are normal and indicate resource movement.',
                howToAvoid: 'Learn the meaning of common HTTP status codes: 200=OK, 301/302=redirect, 404=not found, 500=server error.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the difference between HTTP and HTTPS?',
                'How do you follow an HTTP stream in Wireshark?',
                'What does a 200 status code mean?',
              ],
              answers: [
                'HTTP is unencrypted; HTTPS is encrypted via TLS/SSL.',
                'Use Follow > HTTP Stream from the menu bar.',
                '200 means OK; the request was successful.',
              ],
            },
            notesPrompt: 'Document HTTP requests and responses, status codes, and any security observations. Note if HTTPS traffic was encountered and its limitations.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-02-01-05',
            title: 'TLS Fundamentals',
            moduleId: 'module-02-01-01',
            toolId: 'tool-02-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Understand TLS fundamentals and TLS handshake in Wireshark.',
              'Identify TLS version and cipher suites.',
              'Recognize secure encrypted traffic.',
            ],
            theory: 'Transport Layer Security (TLS) is the standard protocol for encrypting network communication. The TLS handshake establishes a secure connection between client and server, negotiating encryption algorithms and exchanging keys. Wireshark can decode TLS handshakes, showing the version, cipher suite, and key exchange information.',
            toolOverview: {
              whatItIs: 'TLS fundamentals in Wireshark.',
              whyItExists: 'TLS is essential for secure communication over networks. Understanding TLS handshake analysis is critical for security professionals.',
              problemsItSolves: ['Understanding secure connection establishment', 'Identifying TLS versions and cipher suites', 'Detecting downgrade attacks'],
              domainBelongsTo: 'Network Security & Traffic Analysis',
              majorFeatures: ['TLS handshake visualization', 'Cipher suite identification', 'Version detection'],
              strengths: ['Detailed TLS handshake analysis', 'Cipher suite and version identification', 'Detection of security-related handshake features'],
              limitations: ['Encrypted application data remains hidden without TLS keys', 'Complex handshake analysis requires expertise'],
              professionalUse: 'Secure connection analysis, cipher suite verification, downgrade attack detection, certificate validation.',
              comparisonWithSimilar: 'OpenSSL s_client provides command-line TLS testing. Wireshark provides visual handshake analysis.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Identify TLS handshake',
                  description: 'Look for Client Hello and Server Hello packets in the capture to identify a TLS handshake.',
                  purpose: 'Learn to recognize TLS handshakes.',
                },
                {
                  step: 2,
                  title: 'Identify TLS version and cipher suite',
                  description: 'Examine the TLS handshake details to identify the version (e.g., TLS 1.2) and cipher suite.',
                  purpose: 'Learn to identify TLS version and cipher suite.',
                },
              ],
              expectedObservations: [
                'Client Hello and Server Hello packets are visible.',
                'TLS version and cipher suite are identifiable in the handshake details.',
              ],
            },
            independentPractice: {
              task: 'Start a capture, identify a TLS handshake, and note the TLS version and cipher suite used.',
              hints: [
                'Look for Client Hello and Server Hello as the first packets of a TLS connection.',
                'Expand the TLS details in the packet details pane.',
              ],
            },
            verification: {
              criteria: [
                'You can identify a TLS handshake.',
                'You can note the TLS version and cipher suite.',
              ],
              howToCheck: 'Start a capture, identify a TLS handshake, and verify the correct version and cipher suite are noted.',
            },
            commonMistakes: [
              {
                mistake: 'Confusing TLS with SSL; TLS is the modern successor to SSL 3.0.',
                whyItOccurs: 'Historical terminology often uses SSL and TLS interchangeably.',
                howToAvoid: 'Remember: TLS is the modern standard; SSL 3.0 is deprecated and insecure.',
              },
              {
                mistake: 'Overlooking the importance of TLS version; older versions (SSL 3.0, TLS 1.0, TLS 1.1) have known vulnerabilities.',
                whyItOccurs: 'Older TLS versions have known security vulnerabilities (e.g., POODLE attack on SSL 3.0).',
                howToAvoid: 'Prioritize TLS 1.2 or higher for secure connections.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of the TLS handshake?',
                'How can you identify the TLS version in Wireshark?',
                'What are some vulnerabilities of older TLS versions?',
              ],
              answers: [
                'The TLS handshake establishes a secure connection between client and server.',
                'Expand the TLS handshake details to view the version and cipher suite.',
                'Older versions (SSL 3.0, TLS 1.0, TLS 1.1) have known vulnerabilities.',
              ],
            },
            notesPrompt: 'Document TLS handshake observations, including version and cipher suite. Note any deprecated or vulnerable TLS versions encountered.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-02-01-06',
            title: 'Network Conversations and Flow Analysis',
            moduleId: 'module-02-01-01',
            toolId: 'tool-02-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Analyze network conversations using Wireshark\'s Conversations feature.',
              'Understand endpoint communication patterns.',
              'Identify unusual communication patterns.',
            ],
            theory: 'Wireshark\'s Conversations feature provides a summary of traffic between endpoints, showing sent/received bytes, packets, and duration. This is essential for understanding overall network behavior, identifying bandwidth-heavy endpoints, and detecting unusual communication patterns that may indicate malware communication or data exfiltration.',
            toolOverview: {
              whatItIs: 'Wireshark Conversations feature.',
              whyItExists: 'Provides a high-level summary of network traffic between endpoints, essential for traffic analysis and anomaly detection.',
              problemsItSolves: ['Identifying bandwidth-heavy endpoints', 'Detecting unusual communication patterns', 'Summarizing network traffic for reports'],
              domainBelongsTo: 'Network Security & Traffic Analysis',
              majorFeatures: ['Endpoint pairs summary', 'Sent/received bytes and packets', 'Duration of communication'],
              strengths: ['High-level traffic summary', 'Easy identification of heavy endpoints', 'Report-friendly format'],
              limitations: ['Does not show packet-level details within the summary', 'May be overwhelming for very large captures'],
              professionalUse: 'Network traffic analysis, bandwidth monitoring, detecting potential data exfiltration, traffic reporting.',
              comparisonWithSimilar: 'Command-line tools like ntop provide similar traffic analysis. Wireshark\'s Conversations feature is integrated and visual.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Open Conversations window',
                  description: 'Go to Statistics > Conversations to see the list of endpoint pairs and traffic summaries.',
                  purpose: 'Learn to open the Conversations window.',
                },
                {
                  step: 2,
                  title: 'Identify bandwidth-heavy endpoints',
                  description: 'Sort by Bytes Sent or Bytes Received to identify the most communicative endpoints.',
                  purpose: 'Learn to identify heavy endpoints.',
                },
                {
                  step: 3,
                  title: 'Analyze unusual patterns',
                  description: 'Look for endpoint pairs with unusual traffic patterns or durations.',
                  purpose: 'Learn to detect unusual patterns.',
                },
              ],
              expectedObservations: [
                'The Conversations window shows a list of endpoint pairs.',
                'Bytes Sent/Received and packet counts are visible.',
                'Sorting reveals the most communicative endpoints.',
              ],
            },
            independentPractice: {
              task: 'Open the Conversations window, sort by Bytes Sent, and identify the top 3 endpoint pairs communicating the most. Note their IP addresses and traffic direction.',
              hints: [
                'Use the Sort by column headers.',
                'Note the IP addresses and whether the traffic is sent or received.',
              ],
            },
            verification: {
              criteria: [
                'You can open the Conversations window.',
                'You can sort by Bytes Sent/Received.',
                'You can identify the top communicating endpoints.',
              ],
              howToCheck: 'Open Conversations, sort, and verify the correct endpoints are identified.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to sort by the correct column to identify heavy endpoints.',
                whyItOccurs: 'The default sort may not highlight the most communicative endpoints.',
                howToAvoid: 'Always sort by Bytes Sent or Bytes Received to find the heaviest traffic.',
              },
              {
                mistake: 'Overinterpreting normal bidirectional communication as suspicious.',
                whyItOccurs: 'Regular application communication (e.g., client-server) is bidirectional and expected.',
                howToAvoid: 'Correlate findings with expected application behavior and network architecture.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What does the Conversations window summarize?',
                'How do you identify bandwidth-heavy endpoints?',
                'What might unusual communication patterns indicate?',
              ],
              answers: [
                'The Conversations window summarizes traffic between endpoint pairs.',
                'Sort by Bytes Sent or Bytes Received.',
                'May indicate malware communication, data exfiltration, or misconfigured services.',
              ],
            },
            notesPrompt: 'Document the top communicating endpoints, their IP addresses, traffic direction, and any unusual patterns observed.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-02-01-07',
            title: 'Network Monitoring',
            moduleId: 'module-02-01-01',
            toolId: 'tool-02-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use Wireshark for ongoing network monitoring.',
              'Set up alerts for specific network events.',
              'Generate network monitoring reports.',
            ],
            theory: 'Wireshark can be used for ongoing network monitoring by capturing traffic over extended periods. Alerts can be set up for specific events (e.g., excessive traffic, known threat signatures). Generated reports provide insights into network health and security status.',
            toolOverview: {
              whatItIs: 'Wireshark for network monitoring and reporting.',
              whyItExists: 'Enables continuous network traffic monitoring and analysis for security and operational insights.',
              problemsItSolves: ['Prolonged traffic monitoring', 'Alerting on specific events', 'Generating security and operational reports'],
              domainBelongsTo: 'Network Security & Traffic Analysis',
              majorFeatures: ['Extended capture sessions', 'Alert configuration (via scripts or external tools)', 'Report generation'],
              strengths: ['Detailed traffic analysis', 'Powerful filtering for alert conditions', 'Report generation for stakeholders'],
              limitations: ['Long captures generate large data volumes', 'Alert setup may require scripting or external tools'],
              professionalUse: 'Continuous network monitoring, security operations, bandwidth reporting, incident investigation.',
              comparisonWithSimilar: 'Commercial NID/IPS solutions provide automated monitoring. Wireshark provides detailed, flexible analysis suited for investigative and reporting purposes.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Start a prolonged capture',
                  description: 'Start a Wireshark capture intended to run for several minutes or hours, saving to a file.',
                  purpose: 'Learn to start a prolonged capture.',
                },
                {
                  step: 2,
                  title: 'Generate a summary report',
                  description: 'Use Statistics > Conversations and Statistics > IO Graphs to generate network monitoring reports.',
                  purpose: 'Learn to generate reports.',
                },
              ],
              expectedObservations: [
                'The capture runs for the specified duration and is saved to a file.',
                'Statistics reports are generated showing traffic patterns.',
              ],
            },
            independentPractice: {
              task: 'Start a capture for 2 minutes, save it, and generate the Conversations and IO Graphs statistics reports.',
              hints: [
                'Set a reasonable capture duration to manage file size.',
                'Use Statistics > Conversations for endpoint traffic summaries.',
                'Use Statistics > IO Graphs for traffic volume over time.',
              ],
            },
            verification: {
              criteria: [
                'You can start a prolonged capture.',
                'You can generate summary statistics reports.',
              ],
              howToCheck: 'Start a capture, save it, and generate the statistics reports, verifying the correct output.',
            },
            commonMistakes: [
              {
                mistake: 'Starting captures without a defined duration or purpose, leading to massive data volumes.',
                whyItOccurs: 'Unfocused captures can generate terabytes of data quickly.',
                howToAvoid: 'Define a clear purpose, duration, and filter before starting extended captures.',
              },
              {
                mistake: 'Failing to save captures before generating statistics; losing the data source.',
                whyItOccurs: 'Statistics are derived from the currently loaded capture file.',
                howToAvoid: 'Always save the capture file before generating statistics.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you start a prolonged capture?',
                'How do you generate a summary report?',
                'What statistics are available in Wireshark?',
              ],
              answers: [
                'Use the Start button in the capture options dialog to start a capture with a defined duration.',
                'Use Statistics > Conversations and Statistics > IO Graphs.',
                'Available statistics include Conversations, IO Graphs, Endpoint Statistics, and more.',
              ],
            },
            notesPrompt: 'Document capture duration, saved filename, and key findings from the statistics reports. Note any unusual traffic patterns or endpoints.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-02-01-08',
            title: 'IDS and IPS Concepts',
            moduleId: 'module-02-01-01',
            toolId: 'tool-02-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Understand IDS and IPS concepts as they relate to Wireshark analysis.',
              'Identify signatures of common network attacks.',
              'Distinguish between detection and prevention.',
            ],
            theory: 'Intrusion Detection Systems (IDS) and Intrusion Prevention Systems (IPS) monitor network traffic for suspicious activity. IDS detects and alerts on suspicious activity, while IPS can actively block or prevent detected threats. Wireshark analysis can reveal signatures of common network attacks, such as port scans, DDoS, and malware command-and-control traffic.',
            toolOverview: {
              whatItIs: 'IDS and IPS concepts in Wireshark analysis.',
              whyItExists: 'Understanding IDS/IPS is essential for network security monitoring and incident response.',
              problemsItSolves: ['Detecting network attacks', 'Preventing unauthorized access', 'Identifying threat signatures'],
              domainBelongsTo: 'Network Security & Traffic Analysis',
              majorFeatures: ['Signature-based detection', 'Anomaly detection', 'Alert generation'],
              strengths: ['Well-established security concepts', 'Integrated with network monitoring tools', 'Proven in industry'],
              limitations: ['Signature-based detection may miss novel attacks', 'IPS may block legitimate traffic if rules are too aggressive'],
              professionalUse: 'Network security monitoring, intrusion detection/prevention, threat analysis.',
              comparisonWithSimilar: 'Commercial IDS/IPS solutions (e.g., Snort, Suricata) provide automated detection and prevention. Wireshark provides analytical capabilities for investigating captured traffic.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Identify a port scan',
                  description: 'Look for sequences of packets scanning multiple ports on a target host.',
                  purpose: 'Learn to identify a port scan.',
                },
                {
                  step: 2,
                  title: 'Recognize DDoS patterns',
                  description: 'Look for traffic spikes or flood patterns indicating a DDoS attack.',
                  purpose: 'Learn to recognize DDoS patterns.',
                },
              ],
              expectedObservations: [
                'A port scan shows packets sent to multiple ports on a target.',
                'A DDoS pattern shows traffic spikes or flood patterns.',
              ],
            },
            independentPractice: {
              task: 'Start a capture, look for evidence of a port scan (multiple connection attempts to different ports), and identify a DDoS pattern (traffic spike or flood).',
              hints: [
                'Look for many connection attempts to different ports in a short time.',
                'Look for a sudden spike in traffic volume.',
              ],
            },
            verification: {
              criteria: [
                'You can identify a port scan.',
                'You can recognize a DDoS pattern.',
              ],
              howToCheck: 'Start a capture, look for port scan and DDoS patterns, and verify the correct identification.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to correlate capture findings with network topology and expected traffic.',
                whyItOccurs: 'Unusual traffic may be explained by legitimate network operations or architecture.',
                howToAvoid: 'Always correlate findings with network topology, expected behavior, and architecture.',
              },
              {
                mistake: 'Over-alerting on normal network activity as suspicious.',
                whyItOccurs: 'Frequent port scanning or traffic may be part of regular operations (e.g., software updates, cloud services).',
                howToAvoid: 'Correlate findings with known network architecture and expected behavior.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the difference between IDS and IPS?',
                'How can Wireshark help identify network attacks?',
                'What are common signs of a port scan?',
              ],
              answers: [
                'IDS detects and alerts; IPS actively blocks or prevents detected threats.',
                'Wireshark can reveal signatures of common network attacks in captured traffic.',
                'A port scan shows packets sent to multiple ports on a target in a short time.',
              ],
            },
            notesPrompt: 'Document attack signatures observed, including port scan and DDoS patterns. Note the context (e.g., expected vs. unexpected traffic).',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-02-01-09',
            title: 'Firewall Policies and Rule Interpretation',
            moduleId: 'module-02-01-01',
            toolId: 'tool-02-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Interpret firewall policies and rules using Wireshark captures.',
              'Identify allowed and blocked traffic.',
              'Understand firewall rule logic.',
            ],
            theory: 'Firewalls enforce security policies by allowing or blocking traffic based on rules. Wireshark captures can be analyzed to understand which rules allow or block traffic, identify misconfigurations, and troubleshoot connectivity issues. Firewall rules typically consist of conditions involving source/destination IP, ports, and protocols.',
            toolOverview: {
              whatItIs: 'Firewall policy interpretation using Wireshark.',
              whyItExists: 'Helps administrators understand how their firewall rules are functioning and troubleshoot connectivity issues.',
              problemsItSolves: ['Troubleshooting connectivity issues', 'Identifying misconfigured rules', 'Understanding firewall logic'],
              domainBelongsTo: 'Network Security & Traffic Analysis',
              majorFeatures: ['Rule analysis', 'Allowed/blocked traffic identification', 'Misconfiguration detection'],
              strengths: ['Visual analysis of firewall traffic', 'Helps troubleshoot connectivity', 'Identifies rule misconfigurations'],
              limitations: ['May not have complete rule context without firewall admin access', 'Encrypted traffic limits visibility'],
              professionalUse: 'Firewall administration, troubleshooting, security auditing, rule optimization.',
              comparisonWithSimilar: 'Firewall admin consoles provide rule management. Wireshark provides packet-level analysis to validate rule functionality.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Identify allowed traffic',
                  description: 'Analyze a Wireshark capture to identify traffic allowed by the firewall based on source/destination IP and port.',
                  purpose: 'Learn to identify allowed traffic.',
                },
                {
                  step: 2,
                  title: 'Identify blocked traffic',
                  description: 'Look for packets that were dropped or rejected, indicated by TCP RST or ICMP Destination Unreachable messages.',
                  purpose: 'Learn to identify blocked traffic.',
                },
              ],
              expectedObservations: [
                'Allowed traffic matches firewall rule conditions (source/destination IP, port, protocol).',
                'Blocked traffic may show TCP RST or ICMP Destination Unreachable.',
              ],
            },
            independentPractice: {
              task: 'Start a capture, analyze it to identify allowed and blocked traffic based on sample firewall rules (e.g., allow HTTP traffic on port 80 from any source to the web server IP), and note your findings.',
              hints: [
                'Look for traffic matching the firewall rule conditions.',
                'Look for TCP RST or ICMP Destination Unreachable for blocked traffic.',
              ],
            },
            verification: {
              criteria: [
                'You can identify allowed traffic based on firewall rules.',
                'You can identify blocked traffic indicators.',
              ],
              howToCheck: 'Start a capture, analyze based on sample rules, and verify the correct identification.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to account for bidirectional traffic; firewalls may allow inbound but not outbound or vice versa.',
                whyItOccurs: 'Firewall rules are often direction-specific (inbound vs. outbound).',
                howToAvoid: 'Always consider the direction of traffic (inbound vs. outbound) when analyzing firewall rules.',
              },
              {
                mistake: 'Miscounting allowed vs. blocked traffic without full rule context.',
                whyItOccurs: 'Firewall rules may have complex conditions involving time of day, user, or other factors not visible in the capture.',
                howToAvoid: 'Correlate capture findings with available rule documentation and network architecture.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do firewalls allow or block traffic?',
                'What indicates blocked traffic in a Wireshark capture?',
                'Why is bidirectional traffic consideration important?',
              ],
              answers: [
                'Firewalls enforce rules based on source/destination IP, ports, and protocols.',
                'TCP RST or ICMP Destination Unreachable messages indicate blocked traffic.',
                'Firewall rules are often direction-specific (inbound vs. outbound).',
              ],
            },
            notesPrompt: 'Document allowed and blocked traffic observations, firewall rule conditions, and any connectivity issues identified.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-02-01-10',
            title: 'Network Segmentation',
            moduleId: 'module-02-01-01',
            toolId: 'tool-02-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Analyze network segmentation using Wireshark captures.',
              'Identify segmented network zones and traffic flow between them.',
              'Evaluate segmentation effectiveness for security.',
            ],
            theory: 'Network segmentation divides a network into smaller, isolated segments to improve security and performance. Wireshark captures can reveal traffic flow between segments, verify segmentation effectiveness, and identify segmentation misconfigurations that may allow lateral movement.',
            toolOverview: {
              whatItIs: 'Network segmentation analysis using Wireshark.',
              whyItExists: 'Understanding network segmentation is essential for security design and assessing the effectiveness of segmentation in preventing lateral movement.',
              problemsItSolves: ['Assessing segmentation effectiveness', 'Identifying lateral movement paths', 'Evaluating security posture'],
              domainBelongsTo: 'Network Security & Traffic Analysis',
              majorFeatures: ['Segment traffic flow analysis', 'Lateral movement detection', 'Segmentation effectiveness evaluation'],
              strengths: ['Visual analysis of segment interactions', 'Identifies lateral movement paths', 'Evaluates security posture'],
              limitations: ['May require knowledge of network topology', 'Encrypted traffic limits visibility of segment boundaries'],
              professionalUse: 'Security design assessment, lateral movement analysis, security posture evaluation.',
              comparisonWithSimilar: 'Network Diagrams and topology tools provide layout. Wireshark provides traffic flow analysis complementary to topology tools.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Identify segment traffic flow',
                  description: 'Analyze a Wireshark capture to identify traffic between network segments (e.g., between VLANs or DMZ and internal network).',
                  purpose: 'Learn to identify segment traffic flow.',
                },
                {
                  step: 2,
                  title: 'Evaluate segmentation effectiveness',
                  description: 'Determine if traffic between segments is as expected and if any unexpected lateral movement is possible.',
                  purpose: 'Learn to evaluate segmentation effectiveness.',
                },
              ],
              expectedObservations: [
                'Traffic flow between segments is visible.',
                'Unexpected lateral movement may be identified.',
              ],
            },
            independentPractice: {
              task: 'Start a capture involving multiple network segments (simulated or real), and analyze the traffic flow between segments. Note any unexpected inter-segment traffic that may indicate misconfiguration or lateral movement potential.',
              hints: [
                'Identify the IP ranges or VLANs for each segment.',
                'Look for traffic between different IP ranges.',
              ],
            },
            verification: {
              criteria: [
                'You can identify segment traffic flow.',
                'You can evaluate segmentation effectiveness.',
              ],
              howToCheck: 'Start a capture involving segments, analyze the flow, and verify the correct evaluation.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to account for routing devices that may forward traffic between segments unexpectedly.',
                whyItOccurs: 'Routers and gateways may forward traffic between segments based on routing tables.',
                howToAvoid: 'Understand the network routing topology and expected traffic flow between segments.',
              },
              {
                mistake: 'Overestimating segmentation effectiveness without considering encrypted traffic or application-level protocols that may traverse segment boundaries.',
                whyItOccurs: 'Encrypted applications (e.g., VPNs, TLS tunnels) may traverse segment boundaries by design.',
                howToAvoid: 'Consider the role of encryption and application-level protocols in segment traversal.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of network segmentation?',
                'How can Wireshark help analyze segmentation?',
                'What may indicate misconfiguration or lateral movement potential?',
              ],
              answers: [
                'Network segmentation divides a network into isolated segments to improve security and performance.',
                'Wireshark reveals traffic flow between segments and identifies lateral movement paths.',
                'Encrypted applications, unexpected traffic patterns, and inter-segment communication not documented in policy may indicate issues.',
              ],
            },
            notesPrompt: 'Document segment traffic flow observations, evaluation of segmentation effectiveness, and any misconfigurations or lateral movement potential identified.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-02-01-11',
            title: 'Abnormal Traffic Pattern Identification',
            moduleId: 'module-02-01-01',
            toolId: 'tool-02-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Identify abnormal traffic patterns using Wireshark.',
              'Understand indicators of unusual network behavior.',
              'Report abnormal findings for further investigation.',
            ],
            theory: 'Abnormal traffic patterns can indicate network issues, misconfigurations, or security threats. Wireshark analysis can reveal patterns such as unusual bandwidth usage, unexpected protocols, unusual source/destination pairs, and traffic at odd hours. Recognizing these patterns is essential for threat detection and network troubleshooting.',
            toolOverview: {
              whatItIs: 'Abnormal traffic pattern identification using Wireshark.',
              whyItExists: 'Essential for threat detection and network troubleshooting.',
              problemsItSolves: ['Identifying unusual bandwidth usage', 'Detecting unknown protocols', 'Finding unusual source/destination pairs'],
              domainBelongsTo: 'Network Security & Traffic Analysis',
              majorFeatures: ['Pattern recognition', 'Anomaly detection', 'Reporting findings'],
              strengths: ['Visual identification of anomalies', 'Detailed packet-level analysis', 'Complements automated monitoring tools'],
              limitations: ['May produce false positives', 'Requires knowledge of normal network behavior to identify anomalies'],
              professionalUse: 'Threat detection, network troubleshooting, incident investigation.',
              comparisonWithSimilar: 'Network behavior analysis tools provide automated anomaly detection. Wireshark provides detailed, human-driven analysis complementary to automated tools.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Identify unusual bandwidth usage',
                  description: 'Use Wireshark\'s IO Graphs and Conversations to identify unusual bandwidth spikes or patterns.',
                  purpose: 'Learn to identify unusual bandwidth usage.',
                },
                {
                  step: 2,
                  title: 'Report abnormal findings',
                  description: 'Document the unusual pattern, including source/destination IPs, protocols, and observed behavior, for further investigation.',
                  purpose: 'Learn to report abnormal findings.',
                },
              ],
              expectedObservations: [
                'IO Graphs or Conversations show unusual bandwidth usage.',
                'Findings are documented with source/destination IPs, protocols, and behavior.',
              ],
            },
            independentPractice: {
              task: 'Start a capture, use IO Graphs and Conversations to identify any unusual bandwidth usage or patterns, and document the findings with source/destination IPs and protocols.',
              hints: [
                'Use Statistics > IO Graphs for bandwidth over time.',
                'Use Statistics > Conversations for endpoint traffic summaries.',
              ],
            },
            verification: {
              criteria: [
                'You can identify unusual bandwidth usage.',
                'You can document abnormal findings with source/destination IPs and protocols.',
              ],
              howToCheck: 'Start a capture, identify unusual patterns, and document the findings.',
            },
            commonMistakes: [
              {
                mistake: 'Categorizing normal traffic spikes as abnormal without context.',
                whyItOccurs: 'Legitimate traffic spikes may occur during software updates, backups, or large file transfers.',
                howToAvoid: 'Correlate findings with known scheduled tasks, backups, and file transfers.',
              },
              {
                mistake: 'Failing to document the context of the observation (time of day, network events).',
                whyItOccurs: 'Lack of context makes it difficult to assess whether the observation is truly abnormal.',
                howToAvoid: 'Always document the time, duration, and any related network events when observing abnormal patterns.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What are common indicators of abnormal traffic patterns?',
                'How should abnormal findings be documented?',
                'Why is context important when identifying anomalies?',
              ],
              answers: [
                'Common indicators include unusual bandwidth usage, unexpected protocols, and unusual source/destination pairs.',
                'Document the pattern, source/destination IPs, protocols, time of day, and related network events.',
                'Context helps assess whether the observation is truly abnormal compared to normal network behavior.',
              ],
            },
            notesPrompt: 'Document abnormal traffic patterns observed, including source/destination IPs, protocols, time of day, and any related network events. Note the context and why the pattern is considered abnormal.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-02-01-12',
            title: 'Alert Interpretation',
            moduleId: 'module-02-01-01',
            toolId: 'tool-02-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Interpret network security alerts based on Wireshark analysis.',
              'Correlate Wireshark findings with alert data.',
              'Produce a short analysis report of findings.',
            ],
            theory: 'Network security alerts often reference captured traffic or protocol behavior. Wireshark analysis provides the detailed packet-level evidence to support or refute alerts. Correlating findings helps prioritize responses and produce informed incident reports.',
            toolOverview: {
              whatItIs: 'Alert interpretation using Wireshark analysis.',
              whyItExists: 'Essential for incident response and producing informed security reports.',
              problemsItSolves: ['Correlating captured traffic with alerts', 'Prioritizing incident response', 'Producing detailed analysis reports'],
              domainBelongsTo: 'Network Security & Traffic Analysis',
              majorFeatures: ['Evidence collection', 'Finding correlation', 'Report generation'],
              strengths: ['Detailed packet-level evidence', 'Supports incident response', 'Produces informed reports'],
              limitations: ['May require correlation with other security tools and logs', 'Alert context may be limited to what is captured'],
              professionalUse: 'Incident response, security reporting, prioritizing remediation actions.',
              comparisonWithSimilar: 'SIEM platforms correlate alerts from multiple sources. Wireshark provides detailed packet-level evidence to support alert correlation.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Correlate a captured alert',
                  description: 'Given an alert about suspicious DNS traffic, use Wireshark to capture and analyze the DNS traffic, identifying the domain names and any anomalies.',
                  purpose: 'Learn to correlate alerts with captured traffic.',
                },
                {
                  step: 2,
                  title: 'Produce an analysis report',
                  description: 'Write a short report summarizing the alert, the Wireshark findings, and recommended actions.',
                  purpose: 'Learn to produce an analysis report.',
                },
              ],
              expectedObservations: [
                'The Wireshark analysis provides evidence supporting or refuting the alert.',
                'The analysis report summarizes the alert, findings, and recommended actions.',
              ],
            },
            independentPractice: {
              task: 'Given an alert about unusual outbound HTTP traffic, use Wireshark to capture and analyze the traffic, identify the destination domains, and write a short analysis report summarizing the findings and recommended actions.',
              hints: [
                'Use the alert as a starting point for the analysis.',
                'Focus on destination domains, protocols, and any unusual patterns.',
                'Write a report with: alert summary, Wireshark findings, and recommended actions.',
              ],
            },
            verification: {
              criteria: [
                'You can correlate a captured alert with Wireshark analysis.',
                'You can produce a short analysis report of findings.',
              ],
              howToCheck: 'Given an alert, use Wireshark to analyze, then write a short report and verify the correct content.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to correlate the alert with actual captured traffic, leading to unverified conclusions.',
                whyItOccurs: 'Assuming the alert is accurate without evidence.',
                howToAvoid: 'Always use Wireshark (or other captured traffic) to verify or refute alerts.',
              },
              {
                mistake: 'Producing a report without summarizing the alert, findings, and actions clearly.',
                whyItOccurs: 'Report structure may be unclear or missing key elements.',
                howToAvoid: 'Use a structured format: alert summary, Wireshark findings, and recommended actions.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How does Wireshark analysis support alert correlation?',
                'What should a short analysis report include?',
                'Why is correlation with captured traffic important?',
              ],
              answers: [
                'Wireshark provides detailed packet-level evidence to support or refute alerts.',
                'A short analysis report should include: alert summary, Wireshark findings, and recommended actions.',
                'Correlation with captured traffic provides evidence for the alert’s validity.',
              ],
            },
            notesPrompt: 'Document the alert, Wireshark findings, and recommended actions in a short analysis report format. Note any limitations or additional context needed.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
        ],
      },
    ],
    order: 1,
  },
  {
    id: 'tool-02-02',
    name: 'tcpdump',
    description: 'Command-line packet capture and analysis. Capture network traffic to file for later analysis, filter in real-time, and use in scripts for automation.',
    domainId: 'domain-02',
    category: 'Packet Analysis',
    color: '#8b5cf6',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 2,
  },
  {
    id: 'tool-02-03',
    name: 'Zeek',
    description: 'Network security monitoring framework. Produce detailed connection logs, analyze traffic for security events, and generate detectable evidence of network activity.',
    domainId: 'domain-02',
    category: 'Monitoring',
    color: '#06b6d4',
    difficulty: 'Advanced',
    estimatedSessions: 8,
    modules: [],
    order: 3,
  },
  {
    id: 'tool-02-04',
    name: 'Suricata',
    description: 'High-performance network IDS/IPS. Analyze network traffic for threat detection, logging, and intrusion prevention rules.',
    domainId: 'domain-02',
    category: 'IDS/IPS',
    color: '#8b5cf6',
    difficulty: 'Advanced',
    estimatedSessions: 6,
    modules: [],
    order: 4,
  },
  {
    id: 'tool-02-05',
    name: 'Snort',
    description: 'Classic network intrusion detection system. Rule-based detection for network threats, widely deployed and studied in enterprise environments.',
    domainId: 'domain-02',
    category: 'IDS/IPS',
    color: '#ef4444',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 5,
  },
  {
    id: 'tool-02-06',
    name: 'pfSense',
    description: 'Open source firewall and router platform. Learn firewall configuration, VPN setup, and network security appliance management.',
    domainId: 'domain-02',
    category: 'Firewall',
    color: '#f59e0b',
    difficulty: 'Intermediate',
    estimatedSessions: 8,
    modules: [],
    order: 6,
  },
  {
    id: 'tool-02-07',
    name: 'OPNsense',
    description: 'Alternative open source firewall platform. Compare with pfSense, learn different firewall UI and configuration approaches.',
    domainId: 'domain-02',
    category: 'Firewall',
    color: '#f97316',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 7,
  },
]

// Domain 03 Tools
domain03.tools = [
  {
    id: 'tool-03-01',
    name: 'Wazuh',
    description: 'Open source SIEM and XDR platform. Log analysis, vulnerability detection, integrity monitoring, and incident response capabilities.',
    domainId: 'domain-03',
    category: 'SIEM',
    color: '#3b82f6',
    difficulty: 'Intermediate',
    estimatedSessions: 12,
    modules: [
      {
        id: 'module-03-01-01',
        title: 'SOC Operations and Workflow',
        description: 'Introduction to SOC operations and daily workflow.',
        lessons: [
          {
            id: 'lesson-03-01-01',
            title: 'SOC Operations and Workflow',
            moduleId: 'module-03-01-01',
            toolId: 'tool-03-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Understand the daily operations of a Security Operations Center.',
              'Learn the typical workflow for handling security events.',
              'Identify the key roles and responsibilities in a SOC team.',
            ],
            theory: 'A Security Operations Center (SOC) is a centralized facility where security analysts monitor and analyze security events on a continuous basis. The SOC workflow typically involves monitoring alert feeds, triaging alerts, investigating incidents, and documenting findings. Key roles include SOC analysts, team leads, and incident handlers. Understanding the workflow is essential for efficient incident response and maintaining security posture.',
            toolOverview: {
              whatItIs: 'Wazuh is an open-source SIEM and XDR platform that provides log analysis, vulnerability detection, integrity monitoring, and incident response capabilities.',
              whyItExists: 'Provides a cost-effective, unified platform for security monitoring and incident management. Essential for organizations seeking enterprise-grade security capabilities without the licensing costs of commercial SIEMs.',
              problemsItSolves: ['Centralized log management', 'Vulnerability identification', 'File integrity monitoring', 'Incident response coordination'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Log collection and analysis', 'Vulnerability detection', 'File integrity monitoring', 'Alerting and reporting', 'XDR integration'],
              strengths: ['Open-source and cost-effective', 'Comprehensive feature set', 'Easy deployment and scaling', 'Strong community support'],
              limitations: ['May require more configuration for enterprise-grade features', 'Community edition lacks some advanced commercial features', 'Performance tuning may be needed for large environments'],
              professionalUse: 'SOC monitoring, threat detection, incident investigation, compliance reporting, vulnerability management.',
              comparisonWithSimilar: 'Commercial SIEMs like Splunk, QRadar, and Elastic provide similar capabilities with more enterprise features and support. Wazuh provides a powerful open-source alternative.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Access Wazuh Dashboard',
                  description: 'Navigate to the Wazuh dashboard URL (typically http://localhost:5601 or http://localhost:1515).',
                  purpose: 'Learn to access the Wazuh interface.',
                },
                {
                  step: 2,
                  title: 'View overview dashboard',
                  description: 'Examine the dashboard for an overview of alerts, detections, and system health.',
                  purpose: 'Learn to interpret the overview.',
                },
                {
                  step: 3,
                  title: 'Check agent status',
                  description: 'Verify that Wazuh agents are connected and reporting to the manager.',
                  purpose: 'Learn to check agent status.',
                },
              ],
              expectedObservations: [
                'The dashboard provides a visual overview of security events.',
                'Agent status shows whether endpoints are connected and sending data.',
                'The overview includes alerts, detections, and system health indicators.',
              ],
            },
            independentPractice: {
              task: 'Access the Wazuh dashboard (localhost:5601 or localhost:1515), verify that the dashboard loads, and check the agent status to confirm agents are connected.',
              hints: [
                'Use a web browser to navigate to the dashboard URL.',
                'Look for the "Agents" or "Status" section to verify connections.',
              ],
            },
            verification: {
              criteria: [
                'You can access the Wazuh dashboard.',
                'You can view the overview and agent status.',
              ],
              howToCheck: 'Access the dashboard, verify it loads, and confirm agents are showing as connected.',
            },
            commonMistakes: [
              {
                mistake: 'Unable to access the dashboard due to incorrect URL or service not running.',
                whyItOccurs: 'The Wazuh manager or dashboard service may not be running, or the URL may be incorrect.',
                howToAvoid: 'Ensure the Wazuh services are running (typically systemctl start wazuh-manager and systemctl start wazuh-api on Linux).',
              },
              {
                mistake: 'Misinterpreting agent status; agents may show as "pending" initially.',
                whyItOccurs: 'Agents may take a few moments to establish connection after deployment.',
                howToAvoid: 'Wait a minute or two after deploying agents and refresh the dashboard.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of a SOC?',
                'How do you access the Wazuh dashboard?',
                'What does agent status indicate?',
              ],
              answers: [
                'A SOC is a centralized facility for continuous security monitoring and analysis.',
                'Typically at http://localhost:5601 or http://localhost:1515 for Wazuh.',
                'Agent status indicates whether endpoints are connected and reporting data to the Wazuh manager.',
              ],
            },
            notesPrompt: 'Document dashboard observations, agent status, and any initial findings. Note the URL used and any configuration required to access the dashboard.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-01-02',
            title: 'Security Event Monitoring',
            moduleId: 'module-03-01-01',
            toolId: 'tool-03-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Monitor security events using Wazuh.',
              'Understand event sources and log collection.',
              'Identify security-relevant events in the monitoring interface.',
            ],
            theory: 'Wazuh collects logs from endpoints, containers, and cloud environments. It normalizes and correlates these events to generate alerts. Understanding event sources (system logs, application logs, security logs) is essential for effective monitoring and alert triage.',
            toolOverview: {
              whatItIs: 'Security event monitoring in Wazuh.',
              whyItExists: 'Provides continuous visibility into security events across the environment. Essential for detecting anomalies and potential threats in real-time.',
              problemsItSolves: ['Visibility into security events', 'Real-time threat detection', 'Centralized log management'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Log collection from multiple sources', 'Real-time event analysis', 'Alert generation', 'Dashboard visualization'],
              strengths: ['Comprehensive log collection', 'Real-time analysis', 'Customizable alerting', 'Integration with XDR'],
              limitations: ['Log volume can impact performance', 'Configuration complexity for diverse environments', 'May require tuning to reduce false positives'],
              professionalUse: 'Real-time threat detection, security monitoring, alert triage, compliance logging.',
              comparisonWithSimilar: 'Commercial SIEMs provide similar log collection and monitoring capabilities. Wazuh offers a cost-effective open-source alternative with strong community support.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Select a log source',
                  description: 'In the Wazuh dashboard, navigate to the log sources section and select a system log (e.g., system.auth.log or Windows Event Log).',
                  purpose: 'Learn to select log sources.',
                },
                {
                  step: 2,
                  title: 'Filter for security events',
                  description: 'Apply a filter to view authentication failures, privilege changes, or other security-relevant events.',
                  purpose: 'Learn to filter security events.',
                },
              ],
              expectedObservations: [
                'The log source section displays available logging endpoints.',
                'Filtering narrows the view to security-relevant events.',
                'Authentication failures and privilege changes are commonly flagged.',
              ],
            },
            independentPractice: {
              task: 'Navigate to the log sources section, select a system authentication log, and apply a filter for "failed" events to view authentication failure attempts.',
              hints: [
                'Use the dashboard\'s search and filter capabilities.',
                'Look for common fields like "status=failed" or "event=authentication_failure".',
              ],
            },
            verification: {
              criteria: [
                'You can select a log source.',
                'You can apply a filter for security events.',
              ],
              howToCheck: 'Select a log source, apply a filter, and verify the correct events are displayed.',
            },
            commonMistakes: [
              {
                mistake: 'Over-filtering and missing relevant events.',
                whyItOccurs: 'Overly specific filters may exclude events that are security-relevant but use different terminology.',
                howToAvoid: 'Start with broad filters and narrow down iteratively. Consult Wazuh documentation for common field names.',
              },
              {
                mistake: 'Failing to understand the log source configuration; some logs may not be collected by default.',
                whyItOccurs: 'Wazuh requires specific configuration to collect certain log types.',
                howToAvoid: 'Consult Wazuh documentation for supported log sources and configuration requirements.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What are the common sources of security events in Wazuh?',
                'How do you filter for authentication failures?',
                'Why is log collection important for threat detection?',
              ],
              answers: [
                'Common sources include system authentication logs, application logs, file integrity logs, and Windows Event Logs.',
                'Use the dashboard filter bar and search for terms like "failed", "authentication", or specific error codes.',
                'Log collection provides the visibility needed to detect and investigate security incidents.',
              ],
            },
            notesPrompt: 'Document log sources configured, filters applied, and any security-relevant events observed. Note any configuration requirements for log collection.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-01-03',
            title: 'Log Sources',
            moduleId: 'module-03-01-01',
            toolId: 'tool-03-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Identify and configure various log sources in Wazuh.',
              'Understand the different types of logs collected (system, application, security).',
              'Configure log collection for new endpoints.',
            ],
            theory: 'Wazuh supports collection of diverse log sources including system logs (syslog, Windows Event Viewer), application logs, container logs, and cloud platform logs. Proper configuration is essential for ensuring that all relevant security data is captured and analyzed.',
            toolOverview: {
              whatItIs: 'Log source configuration in Wazuh.',
              whyItExists: 'Ensures that all relevant security data is captured from endpoints and environments. Different environments require different log sources for comprehensive coverage.',
              problemsItSolves: ['Incomplete log coverage', 'Missing security events from unconfigured sources', 'Blind spots in monitoring'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['System log collection (syslog, Windows Event Log)', 'Application log support', 'Container and Kubernetes log collection', 'Cloud platform integration (AWS, Azure, GCP)'],
              strengths: ['Broad support for diverse environments', 'Easy configuration through the dashboard or agent packages', 'Cloud-native capabilities'],
              limitations: ['Configuration can be complex in heterogeneous environments', 'Some cloud-native log sources may require additional setup', 'Log volume varies significantly by environment'],
              professionalUse: 'Comprehensive security monitoring, ensuring no blind spots in log coverage, compliance with logging requirements.',
              comparisonWithSimilar: 'Commercial SIEMs offer similar log source integration. Wazuh\'s open-source nature allows for flexible configuration and extension.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Add a new system log source',
                  description: 'In the Wazuh manager configuration, add a new system log path (e.g., /var/log/syslog) and restart the manager to begin collection.',
                  purpose: 'Learn to add a system log source.',
                },
                {
                  step: 2,
                  title: 'Verify log collection',
                  description: 'Check the Wazuh dashboard to confirm that logs from the new source are appearing.',
                  purpose: 'Learn to verify collection.',
                },
              ],
              expectedObservations: [
                'The new log path is added to the Wazuh manager configuration.',
                'Logs from the new source appear in the dashboard after the manager restart.',
              ],
            },
            independentPractice: {
              task: 'Configure Wazuh to collect logs from /var/log/custom.log (or a simulated path), then verify that the logs appear in the dashboard.',
              hints: [
                'Edit the Wazuh manager configuration file (typically /var/ossec/etc/ossec.conf).',
                'Restart the Wazuh manager service after adding the configuration.',
                'Check the dashboard under "Log data" or "Alerts" to verify collection.',
              ],
            },
            verification: {
              criteria: [
                'You can add a new log source configuration.',
                'You can verify that logs are being collected.',
              ],
              howToCheck: 'Add the log source, restart the manager, and verify dashboard display.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to restart the Wazuh manager after configuration changes.',
                whyItOccurs: 'Changes to the manager configuration are not applied until the service is restarted.',
                howToAvoid: 'Always restart the Wazuh manager (systemctl restart wazuh-manager) after modifying configuration files.',
              },
              {
                mistake: 'Incorrect file paths in the configuration; Wazuh may fail to read logs at the specified path.',
                whyItOccurs: 'Typographical errors or incorrect paths will prevent log collection.',
                howToAvoid: 'Double-check the file path and ensure the Wazuh user has read permissions for the log file.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What types of log sources does Wazuh support?',
                'How do you add a new log source?',
                'Why is restarting the manager necessary?',
              ],
              answers: [
                'Wazuh supports system logs, Windows Event Logs, application logs, container logs, and cloud platform logs.',
                'Add the log path to the Wazuh manager configuration (ossec.conf) and restart the manager.',
                'Configuration changes are not applied until the Wazuh manager service is restarted.',
              ],
            },
            notesPrompt: 'Document log sources configured, configuration changes made, and any verification steps taken. Note any challenges encountered during configuration.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-01-04',
            title: 'Event Analysis',
            moduleId: 'module-03-01-01',
            toolId: 'tool-03-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Analyze security events in Wazuh to identify potential threats.',
              'Correlate events across different log sources.',
              'Understand the alert classification system.',
            ],
            theory: 'Wazuh generates alerts based on correlation rules and threshold monitoring. Analysts must review these alerts, correlate related events across different log sources, and classify them based on severity and potential impact. Understanding the alert classification system is essential for prioritizing response efforts.',
            toolOverview: {
              whatItIs: 'Event analysis and alert classification in Wazuh.',
              whyItExists: 'Provides a structured approach to reviewing and prioritizing security alerts. Essential for efficient incident response and resource allocation.',
              problemsItSolves: ['Alert fatigue', 'Prioritizing incidents', 'Structured incident classification'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Correlation rules', 'Threshold monitoring', 'Alert severity classification', 'Case management integration'],
              strengths: ['Structured alert classification', 'Correlation across log sources', 'Integration with case management systems'],
              limitations: ['Complex rule configuration may require expertise', 'Alert fatigue can occur if thresholds are too aggressive', 'Rules may require tuning for specific environments'],
              professionalUse: 'Alert triage, incident prioritization, severity classification, case management.',
              comparisonWithSimilar: 'Commercial SIEMs provide similar alert classification. Wazuh offers open-source flexibility and customization.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Review a generated alert',
                  description: 'In the Wazuh dashboard, navigate to the alerts section and select a recent alert to view its details, including source, severity, and correlation information.',
                  purpose: 'Learn to review alerts.',
                },
                {
                  step: 2,
                  title: 'Correlate with related events',
                  description: 'Use the alert\'s correlation data to find related events in other log sources (e.g., matching source IP, user, or time window).',
                  purpose: 'Learn to correlate events.',
                },
              ],
              expectedObservations: [
                'The alert details include source, severity (low, medium, high, critical), and correlation indicators.',
                'Related events can be found using filters based on source IP, user, or time window.',
              ],
            },
            independentPractice: {
              task: 'Review a sample alert in the Wazuh dashboard, note its severity and source, then use filters to find related events (e.g., same source IP, similar time window) in other log sources.',
              hints: [
                'Use the alert details panel to access correlation data.',
                'Apply filters based on source IP, user, or time range to find related events.',
              ],
            },
            verification: {
              criteria: [
                'You can review an alert and view its details.',
                'You can correlate the alert with related events.',
              ],
              howToCheck: 'Review a sample alert, access its correlation data, and find related events using filters.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to correlate alerts with related events, leading to incomplete analysis.',
                whyItOccurs: 'Analysts may focus on the alert in isolation without investigating related activity.',
                howToAvoid: 'Always use the correlation data provided by the alert to search for related events across log sources.',
              },
              {
                mistake: 'Misclassifying alert severity; what may be "high" in one environment could be "medium" in another.',
                whyItOccurs: 'Severity classification depends on the organizational context and risk tolerance.',
                howToAvoid: 'Establish organizational severity criteria based on asset criticality and risk appetite.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of alert correlation?',
                'How are alerts classified by severity?',
                'What factors influence severity classification?',
              ],
              answers: [
                'Alert correlation identifies related events across log sources, providing a fuller picture of an incident.',
                'Alerts are typically classified as low, medium, high, or critical based on potential impact.',
                'Severity depends on asset criticality, business impact, and organizational risk tolerance.',
              ],
            },
            notesPrompt: 'Document alert review observations, correlation findings, and severity classification. Note any organizational criteria for severity determination.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-01-05',
            title: 'Alert Triage',
            moduleId: 'module-03-01-01',
            toolId: 'tool-03-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Perform alert triage to prioritize security incidents.',
              'Determine the severity and urgency of alerts.',
              'Decide on escalation or closure based on triage findings.',
            ],
            theory: 'Alert triage is the process of reviewing and prioritizing security alerts to determine which require immediate action and which can be closed or delegated. Factors include alert severity, source credibility, asset criticality, and business impact. Effective triage reduces alert fatigue and ensures that the most critical threats receive prompt attention.',
            toolOverview: {
              whatItIs: 'Alert triage process in Wazuh.',
              whyItExists: 'Essential for managing high volumes of security alerts and ensuring that critical threats receive prompt attention. A structured triage process improves efficiency and reduces analyst burnout.',
              problemsItSolves: ['Alert fatigue', 'Inefficient resource allocation', 'Delayed response to critical threats'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Severity assessment', 'Urgency determination', 'Escalation policies', 'Closure criteria'],
              strengths: ['Structured prioritization', 'Reduces alert fatigue', 'Ensures critical threats are addressed promptly'],
              limitations: ['Triage criteria may vary by organization', 'Requires familiarity with the environment to assess asset criticality', 'May still require manual judgment for edge cases'],
              professionalUse: 'SOC operations, incident prioritization, resource allocation, alert management.',
              comparisonWithSimilar: 'Automated ticketing and SOAR platforms provide similar triage capabilities. Wazuh offers built-in triage features with flexibility for customization.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Review and assess severity',
                  description: 'Given three alerts (low, medium, high severity), review each and determine the appropriate triage action: close, monitor, or escalate.',
                  purpose: 'Learn to assess severity and determine triage action.',
                },
                {
                  step: 2,
                  title: 'Apply escalation criteria',
                  description: 'If an alert involves a critical asset or known exploitation, apply the escalation policy to notify the senior analyst or incident response team.',
                  purpose: 'Learn to apply escalation criteria.',
                },
              ],
              expectedObservations: [
                'The triage process determines which alerts require immediate action.',
                'Escalation is triggered for critical assets or known exploitation.',
              ],
            },
            independentPractice: {
              task: 'Given three sample alerts (low, medium, high severity) involving different assets, perform triage: close the low, monitor the medium, and escalate the high. Justify each decision based on asset criticality and alert characteristics.',
              hints: [
                'Consider the asset criticality (e.g., web server vs. workstation).',
                'Review alert characteristics (source, time, observed behavior).',
                'Apply organizational escalation policies.',
              ],
            },
            verification: {
              criteria: [
                'You can perform triage on sample alerts.',
                'You can apply escalation criteria appropriately.',
              ],
              howToCheck: 'Perform triage on the three sample alerts and verify the correct actions are determined.',
            },
            commonMistakes: [
              {
                mistake: 'Escalating all alerts equally, leading to alert fatigue and resource drain.',
                whyItOccurs: 'Without prioritization, all alerts are treated as critical, overwhelming the team.',
                howToAvoid: 'Use severity assessment and organizational triage criteria to differentiate alert priority.',
              },
              {
                mistake: 'Failing to consider asset criticality when triaging; all assets are not equal.',
                whyItOccurs: 'Analysts may treat all alerts equally without considering the importance of the affected asset.',
                howToAvoid: 'Always evaluate the criticality of the affected asset as part of the triage process.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of alert triage?',
                'What factors influence triage decisions?',
                'How does triage reduce alert fatigue?',
              ],
              answers: [
                'Alert triage prioritizes security alerts to ensure critical threats receive prompt attention.',
                'Factors include alert severity, source credibility, asset criticality, and business impact.',
                'By prioritizing critical threats and closing or delegating lower-priority alerts, triage reduces analyst workload and fatigue.',
              ],
            },
            notesPrompt: 'Document triage decisions, justifications, and any escalation actions taken. Note the factors considered (severity, asset criticality, business impact).',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-01-06',
            title: 'Incident Documentation',
            moduleId: 'module-03-01-01',
            toolId: 'tool-03-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Document incident findings using Wazuh data and logs.',
              'Create a structured incident report containing objective, environment, methodology, observations, evidence, findings, and conclusion.',
              'Maintain chain of custody and evidence integrity for forensic purposes.',
            ],
            theory: 'Proper incident documentation is critical for compliance, forensic analysis, and future reference. A structured incident report typically includes: Objective, Environment, Methodology, Observations, Evidence, Findings, Conclusion, and Recommended Improvements. Maintaining chain of custody and evidence integrity ensures that findings are admissible and reliable.',
            toolOverview: {
              whatItIs: 'Incident documentation using Wazuh data.',
              whyItExists: 'Ensures that incident findings are properly recorded, reproducible, and admissible for forensic or compliance purposes.',
              problemsItSolves: ['Incomplete incident records', 'Lack of reproducibility', 'Non-compliance with regulatory requirements'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Structured report templates', 'Evidence linkage to alerts and logs', 'Chain of custody tracking'],
              strengths: ['Ensures comprehensive documentation', 'Facilitates forensic analysis', 'Supports compliance audits'],
              limitations: ['Time-intensive to document thoroughly', 'Requires disciplined note-taking during investigations', 'May overlap with case management system documentation'],
              professionalUse: 'Incident reports, compliance audits, forensic analysis, regulatory submissions.',
              comparisonWithSimilar: 'Case management platforms (e.g., ServiceNow, PagerDuty) provide similar documentation capabilities. Wazuh integrates alert and log data directly into the documentation process.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Generate incident report template',
                  description: 'Using Wazuh alert data, populate a structured report with: Objective (investigate alert), Environment (affected systems), Methodology (steps taken), Observations (findings), Evidence (specific logs and alerts), Findings (root cause or impact), Conclusion (final assessment), Recommended Improvements (preventive measures).',
                  purpose: 'Learn to generate an incident report.',
                },
                {
                  step: 2,
                  title: 'Include evidence references',
                  description: 'Link the report to specific Wazuh alerts and log entries, noting their IDs and timestamps for evidence integrity.',
                  purpose: 'Learn to include evidence references.',
                },
              ],
              expectedObservations: [
                'The report follows the structured template with all required sections.',
                'Evidence references include alert IDs, log sources, and timestamps.',
              ],
            },
            independentPractice: {
              task: 'Given a Wazuh alert about unauthorized privilege escalation, generate a structured incident report documenting the objective, environment, methodology, observations (specific alerts and logs), evidence (alert ID and log entries), findings (privilege escalation confirmed), conclusion (security incident), and recommended improvements (enforce least privilege, monitor for recurrence).',
              hints: [
                'Use the structured template provided in the lesson.',
                'Reference specific Wazuh alert IDs and log source paths and timestamps.',
              ],
            },
            verification: {
              criteria: [
                'You can generate a structured incident report.',
                'You can include evidence references to specific alerts and logs.',
              ],
              howToCheck: 'Generate a report for the given alert and verify all sections are populated with evidence references.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to include specific evidence references (alert IDs, log paths, timestamps).',
                whyItOccurs: 'General descriptions without specific references reduce the report\'s forensic value.',
                howToAvoid: 'Always include alert IDs, log source paths, and timestamps for every finding.',
              },
              {
                mistake: 'Omitting the "Recommended Improvements" section.',
                whyItOccurs: 'Analysts may focus on the incident and forget to document preventive measures.',
                howToAvoid: 'Always include recommended improvements to prevent recurrence.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What are the key sections of a structured incident report?',
                'Why are evidence references important?',
                'Why is the "Recommended Improvements" section important?',
              ],
              answers: [
                'Key sections: Objective, Environment, Methodology, Observations, Evidence, Findings, Conclusion, Recommended Improvements.',
                'Evidence references (alert IDs, log paths, timestamps) ensure forensic integrity and reproducibility.',
                'Documenting preventive measures helps prevent similar incidents and demonstrates due diligence.',
              ],
            },
            notesPrompt: 'Document the incident using the structured template, including all required sections and evidence references. Note any challenges encountered during documentation.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-01-07',
            title: 'MITRE ATT&CK Mapping',
            moduleId: 'module-03-01-01',
            toolId: 'tool-03-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Map Wazuh alerts to MITRE ATT&CK techniques.',
              'Understand how detected activities align with adversary tactics.',
              'Use MITRE ATT&CK to guide detection and response.',
            ],
            theory: 'MITRE ATT&CK is a globally accessible knowledge base of adversary tactics and techniques based on real-world observations. Mapping Wazuh alerts to ATT&CK helps analysts understand the tactics being used, prioritize response, and provide threat intelligence. Each alert can be mapped to a technique based on the MITRE framework, providing context and enabling cross-incident analysis.',
            toolOverview: {
              whatItIs: 'MITRE ATT&CK mapping in Wazuh.',
              whyItExists: 'Provides a standardized framework for understanding adversary behavior. Essential for threat intelligence, detection engineering, and incident response standardization.',
              problemsItSolves: ['Lack of standardized adversary framework', 'Difficulty categorizing threats', 'Enabling cross-incident analysis and threat sharing'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Technique and tactic mapping', 'Real-world correlation', 'Cross-incident analysis capability'],
              strengths: ['Standardized framework', 'Widely adopted in industry', 'Enables threat sharing and comparison'],
              limitations: ['Mapping can be subjective and requires expertise', 'Not all alerts have a direct ATT&CK mapping', 'Framework is extensive and may overwhelm beginners'],
              professionalUse: 'Threat intelligence, detection engineering, incident response standardization, threat hunting.',
              comparisonWithSimilar: 'Other threat intelligence frameworks exist (e.g., Diamond Model, Kill Chain). MITRE ATT&CK is the most widely adopted and comprehensive in the industry.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Identify a Wazuh alert',
                  description: 'Select a Wazuh alert (e.g., brute-force detection, privilege escalation).',
                  purpose: 'Learn to identify an alert for mapping.',
                },
                {
                  step: 2,
                  title: 'Map to MITRE ATT&CK',
                  description: 'Determine the MITRE ATT&CK technique and tactic that best matches the alert (e.g., T1110 for brute-force, T1548 for privilege escalation).',
                  purpose: 'Learn to map to MITRE ATT&CK.',
                },
              ],
              expectedObservations: [
                'The alert is identified and its characteristics are noted.',
                'The corresponding MITRE technique and tactic are determined based on the alert\'s behavior.',
              ],
            },
            independentPractice: {
              task: 'Given a Wazuh alert about lateral movement (e.g., use of PsExec or SMB), identify the MITRE ATT&CK technique (e.g., T1021) and tactic (Execution, Lateral Movement), and note the mapping justification.',
              hints: [
                'Review the MITRE ATT&CK framework for lateral movement techniques.',
                'Match the alert behavior (e.g., PsExec usage) to the closest technique.',
              ],
            },
            verification: {
              criteria: [
                'You can identify a Wazuh alert for mapping.',
                'You can map the alert to a MITRE ATT&CK technique and tactic.',
              ],
              howToCheck: 'Given the alert, identify the technique and tactic and verify the correct mapping.',
            },
            commonMistakes: [
              {
                mistake: 'Forcing a mapping that does not fit; not all alerts have a direct ATT&CK equivalent.',
                whyItOccurs: 'Analysts may try to fit an alert into a technique that only partially matches.',
                howToAvoid: 'If no direct mapping exists, note the alert\'s unique characteristics and document why a specific technique was or was not selected.',
              },
              {
                mistake: 'Overlooking the tactic; focusing only on the technique without considering the broader adversary goal.',
                whyItOccurs: 'The technique (specific action) is easier to identify than the tactic (broader goal).',
                howToAvoid: 'Always consider both the technique (specific action) and the tactic (broader goal, e.g., Credential Access, Lateral Movement, Persistence).',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of MITRE ATT&CK mapping?',
                'How do you map a Wazuh alert to MITRE ATT&CK?',
                'What is the difference between a technique and a tactic?',
              ],
              answers: [
                'ATT&CK mapping provides a standardized framework for understanding adversary behavior, enabling detection engineering, incident response, and threat sharing.',
                'Identify the alert\'s characteristics, then match them to the closest MITRE technique and tactic based on the framework\'s definitions.',
                'A technique is a specific adversary action (e.g., T1059 Command and Scripting Interpreters); a tactic is the broader adversary goal (e.g., Execution, Persistence, Command and Control).',
              ],
            },
            notesPrompt: 'Document the alert mapping, including the technique, tactic, and justification for the mapping. Note any challenges or unique characteristics of the alert that affect the mapping.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-01-08',
            title: 'Report Writing',
            moduleId: 'module-03-01-01',
            toolId: 'tool-03-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Write professional SOC reports based on Wazuh analysis.',
              'Include all required sections: Objective, Environment, Methodology, Observations, Evidence, Findings, Conclusion, Recommended Improvements.',
              'Present findings to stakeholders in a clear and actionable format.',
            ],
            theory: 'Professional SOC reports synthesize analysis findings into a format suitable for stakeholders, including management, IT teams, and compliance auditors. Reports must be clear, concise, and actionable, containing all required sections and evidence-based findings. The ability to write effective reports is a critical skill for SOC analysts.',
            toolOverview: {
              whatItIs: 'Professional report writing using SOC analysis.',
              whyItExists: 'Ensures that security findings are communicated effectively to stakeholders and supports decision-making, compliance, and remediation efforts.',
              problemsItSolves: ['Poor communication of findings', 'Lack of actionable recommendations', 'Non-compliance with reporting standards'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Structured report templates', 'Evidence-based findings', 'Stakeholder-tailored messaging'],
              strengths: ['Clear communication of findings', 'Actionable recommendations', 'Supports compliance and decision-making'],
              limitations: ['Time-intensive to write thoroughly', 'Requires understanding of stakeholder needs', 'May overlap with case management system reporting'],
              professionalUse: 'SOC operations, compliance audits, executive summaries, remediation tracking.',
              comparisonWithSimilar: 'Case management and GRC platforms provide reporting capabilities. Wazuh integrates analysis data directly into the report writing process.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Write a complete SOC report',
                  description: 'Using Wazuh analysis data (alerts, logs, correlations), write a complete report following the template: Objective, Environment, Methodology, Observations, Evidence, Findings, Conclusion, Recommended Improvements.',
                  purpose: 'Learn to write a complete SOC report.',
                },
                {
                  step: 2,
                  title: 'Tailor the report for stakeholders',
                  description: 'Adjust the report\'s technical depth and format for the intended audience (e.g., technical team vs. executive management).',
                  purpose: 'Learn to tailor reports for stakeholders.',
                },
              ],
              expectedObservations: [
                'The report follows the structured template with all required sections.',
                'The report is tailored to the intended audience\'s technical level.',
              ],
            },
            independentPractice: {
              task: 'Given a Wazuh analysis of a phishing campaign (alerts, logs, indicators), write a complete SOC report following the template. Then tailor one version for the technical security team and another for executive management.',
              hints: [
                'Use the structured template: Objective, Environment, Methodology, Observations, Evidence, Findings, Conclusion, Recommended Improvements.',
                'For the technical team: include detailed logs, alert IDs, and technical findings.',
                'For executive management: summarize key findings, business impact, and high-level recommendations.',
              ],
            },
            verification: {
              criteria: [
                'You can write a complete SOC report following the template.',
                'You can tailor the report for different stakeholders.',
              ],
              howToCheck: 'Write the report and verify all sections are present and tailored appropriately.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to tailor the report for the intended audience; too technical for management or too vague for the technical team.',
                whyItOccurs: 'Analysts may write at their own technical level without considering the reader.',
                howToAvoid: 'Identify the intended audience before writing and adjust the technical depth and terminology accordingly.',
              },
              {
                mistake: 'Omitting the "Recommended Improvements" section or providing generic recommendations.',
                whyItOccurs: 'Analysts may focus on the incident and forget to document actionable improvements.',
                howToAvoid: 'Always include specific, actionable recommendations tied to the findings.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What are the key sections of a professional SOC report?',
                'How do you tailor a report for different stakeholders?',
                'Why are recommended improvements important?',
              ],
              answers: [
                'Key sections: Objective, Environment, Methodology, Observations, Evidence, Findings, Conclusion, Recommended Improvements.',
                'Adjust technical depth and terminology based on the audience (technical vs. executive).',
                'Document specific, actionable recommendations tied to the findings to prevent recurrence.',
              ],
            },
            notesPrompt: 'Write a complete SOC report using the template, tailoring it for the intended audience. Note any challenges and how the report was adapted for different stakeholders.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-01-09',
            title: 'SOC Metrics and Key Performance Indicators',
            moduleId: 'module-03-01-01',
            toolId: 'tool-03-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Understand and calculate key SOC metrics and KPIs.',
              'Monitor mean time to detect (MTTD) and mean time to respond (MTTR).',
              'Report SOC performance to stakeholders.',
            ],
            theory: 'SOC metrics and KPIs provide measurable values that demonstrate the effectiveness of security operations. Key metrics include MTTD (Mean Time to Detect), MTTR (Mean Time to Respond), alert volume, false positive rate, and incident resolution rate. These metrics help leadership understand SOC effectiveness and areas for improvement.',
            toolOverview: {
              whatItIs: 'SOC metrics and KPI tracking in Wazuh.',
              whyItExists: 'Provides quantifiable data to evaluate SOC performance and justify resource allocation. Essential for leadership reporting and continuous improvement.',
              problemsItSolves: ['Difficulty demonstrating SOC value', 'Identifying areas for operational improvement', 'Leadership reporting requirements'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Metric calculation', 'Dashboard integration', 'Trend analysis'],
              strengths: ['Quantifiable performance data', 'Supports resource justification', 'Identifies improvement areas'],
              limitations: ['May oversimplify complex operational dynamics', 'Data quality depends on accurate logging and categorization', 'KPIs may vary by organizational goals'],
              professionalUse: 'SOC performance reporting, resource justification, continuous improvement, leadership communication.',
              comparisonWithSimilar: 'Other SIEMs and GRC platforms provide similar metric tracking. Wazuh offers open-source flexibility in metric calculation and reporting.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Calculate MTTD and MTTR',
                  description: 'Using Wazuh alert data, calculate the mean time from first alert to detection (MTTD) and from detection to resolution (MTTR) for a sample incident period.',
                  purpose: 'Learn to calculate SOC metrics.',
                },
                {
                  step: 2,
                  title: 'Generate a metrics report',
                  description: 'Produce a report summarizing alert volume, false positive rate, and MTTD/MTTR over the last month.',
                  purpose: 'Learn to report SOC metrics.',
                },
              ],
              expectedObservations: [
                'The MTTD and MTTR are calculated based on timestamp data in the alerts.',
                'The report includes trend data and comparison to previous periods.',
              ],
            },
            independentPractice: {
              task: 'Given a sample set of Wazuh alerts with timestamps, calculate MTTD and MTTR, then generate a short report summarizing alert volume and false positive rate for the last 30 days.',
              hints: [
                'Use the alert timestamps to calculate time differences.',
                'False positive rate = (false alarms / total alerts) × 100.',
              ],
            },
            verification: {
              criteria: [
                'You can calculate MTTD and MTTR from alert data.',
                'You can generate a SOC metrics report.',
              ],
              howToCheck: 'Calculate MTTD/MTTR from the sample data and verify the report contains the required metrics.',
            },
            commonMistakes: [
              {
                mistake: 'Using incorrect timestamp fields; confusing alert creation time with detection or resolution time.',
                whyItOccurs: 'Different alert data fields record different timestamps.',
                howToAvoid: 'Always verify which timestamp field represents alert creation, detection, and resolution.',
              },
              {
                mistake: 'Failing to normalize data (e.g., excluding known planned maintenance events) when calculating MTTD/MTTR.',
                whyItOccurs: 'Maintenance events can skew the average time metrics.',
                howToAvoid: 'Establish criteria for what counts as a security incident vs. planned activity.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What does MTTD stand for?',
                'What does MTTR stand for?',
                'What metrics are important for SOC leadership reporting?',
              ],
              answers: [
                'MTTD = Mean Time to Detect.',
                'MTTR = Mean Time to Respond.',
                'Important metrics include alert volume, false positive rate, MTTD, MTTR, and incident resolution rate.',
              ],
            },
            notesPrompt: 'Document the MTTD and MTTR calculations, the report contents, and any insights gained about SOC performance. Note any data quality issues encountered.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-01-10',
            title: 'Continuous Improvement in SOC Operations',
            moduleId: 'module-03-01-01',
            toolId: 'tool-03-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Apply continuous improvement methodologies to SOC operations.',
              'Conduct post-incident reviews and retrospectives.',
              'Implement process improvements based on lessons learned.',
            ],
            theory: 'Continuous improvement in SOC operations involves regularly reviewing performance, conducting post-incident retrospectives, and implementing process changes based on lessons learned. Methodologies such as PDCA (Plan-Do-Check-Act) and Six Sigma principles are commonly applied to reduce incident recurrence and improve operational efficiency.',
            toolOverview: {
              whatItIs: 'Continuous improvement in SOC operations.',
              whyItExists: 'Ensures that the SOC evolves and improves over time, reducing incident recurrence and increasing operational efficiency. Essential for long-term security maturity.',
              problemsItSolves: ['Incident recurrence', 'Stagnant operational efficiency', 'Lack of data-driven improvement'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Post-incident reviews', 'PDCA cycle', 'Lessons learned documentation'],
              strengths: ['Reduces incident recurrence', 'Improves operational efficiency', 'Data-driven improvements'],
              limitations: ['Requires organizational commitment to improvement', 'May be resource-intensive initially', 'Cultural change can be challenging'],
              professionalUse: 'SOC maturity development, process optimization, incident prevention, continuous improvement reporting.',
              comparisonWithSimilar: 'Other SIEMs and GRC platforms provide improvement tracking. Wazuh offers open-source flexibility for custom improvement frameworks.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Conduct a post-incident retrospective',
                  description: 'After a sample incident, lead a retrospective meeting using the PDCA framework: Plan (identify improvements), Do (implement changes), Check (measure results), Act (standardize improvements).',
                  purpose: 'Learn to conduct a retrospective.',
                },
                {
                  step: 2,
                  title: 'Implement a process change',
                  description: 'Based on the retrospective, implement a process change (e.g., updated alert tuning, new documentation template) and track its effect over the next month.',
                  purpose: 'Learn to implement process improvements.',
                },
              ],
              expectedObservations: [
                'The retrospective identifies specific improvement actions.',
                'The process change is implemented and its effect is tracked.',
              ],
            },
            independentPractice: {
              task: 'Given a sample incident, conduct a PDCA retrospective: identify 2-3 improvement actions, implement one change, and describe how you would measure its effect over a 30-day period.',
              hints: [
                'Use the PDCA framework: Plan (identify improvements), Do (implement), Check (measure), Act (standardize).',
                'Focus on one change at a time to measure its effect clearly.',
              ],
            },
            verification: {
              criteria: [
                'You can conduct a post-incident retrospective using PDCA.',
                'You can describe a process improvement and how to measure its effect.',
              ],
              howToCheck: 'Conduct the retrospective and verify the improvement actions and measurement plan are documented.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to follow up on implemented improvements; retrospectives without action items.',
                whyItOccurs: 'Organizations may document lessons learned but fail to implement changes.',
                howToAvoid: 'Always assign action items with owners and deadlines during the retrospective.',
              },
              {
                mistake: 'Measuring the wrong metrics to evaluate the improvement.',
                whyItOccurs: 'The chosen metrics may not reflect the actual impact of the change.',
                howToAvoid: 'Define success criteria before implementing the improvement.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the PDCA cycle?',
                'What are the key elements of a post-incident retrospective?',
                'How do you measure the effect of a process improvement?',
              ],
              answers: [
                'PDCA = Plan-Do-Check-Act, a continuous improvement framework.',
                'Key elements: identifying improvement actions, assigning owners, documenting lessons learned, and follow-up.',
                'Define success criteria before implementing, then measure the relevant metrics before and after the change.',
              ],
            },
            notesPrompt: 'Document the retrospective findings, improvement actions, and the plan for measuring their effect. Note any cultural or organizational barriers to improvement.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-01-11',
            title: 'Threat Hunting Fundamentals',
            moduleId: 'module-03-01-01',
            toolId: 'tool-03-01',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Conduct proactive threat hunting using Wazuh data.',
              'Identify indicators of compromise (IOCs) through hypothesis-driven analysis.',
              'Use MITRE ATT&CK framework to guide hunting operations.',
            ],
            theory: 'Threat hunting is the proactive practice of searching for threats that evade existing security controls. Wazuh provides the data foundation (logs, alerts, events) for hypothesis-driven hunting. Analysts formulate hypotheses based on ATT&CK techniques, unusual patterns, or IOCs, then search the data to confirm or refute the hypothesis.',
            toolOverview: {
              whatItIs: 'Threat hunting using Wazuh data.',
              whyItExists: 'Shifts SOC operations from reactive to proactive, enabling discovery of threats that evade automated detection. Essential for mature security operations.',
              problemsItSolves: ['Threats evading automated alerts', 'Blind spots in rule-based detection', 'Proactive identification of persistent threats'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Data-driven hypothesis testing', 'ATT&CK framework integration', 'Iterative investigation'],
              strengths: ['Proactive threat discovery', 'Reduced dwell time', 'Enhanced visibility into adversary activity'],
              limitations: ['Resource-intensive', 'Requires deep knowledge of the environment and ATT&CK', 'May produce false positives'],
              professionalUse: 'Threat hunting operations, proactive security monitoring, adversary analysis.',
              comparisonWithSimilar: 'Commercial threat hunting platforms provide guided workflows. Wazuh offers open-source flexibility for custom hunting queries and frameworks.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Formulate a hunting hypothesis',
                  description: 'Based on a pattern observed in the data (e.g., unusual outbound connections), formulate a hypothesis following an ATT&CK technique (e.g., T1048 Exfiltration Over Command and Control Channel).',
                  purpose: 'Learn to formulate a hunting hypothesis.',
                },
                {
                  step: 2,
                  title: 'Execute a hunt using Wazuh queries',
                  description: 'Use Wazuh SPL-like queries to search for evidence supporting or refuting the hypothesis across log sources.',
                  purpose: 'Learn to execute a threat hunt.',
                },
              ],
              expectedObservations: [
                'The hypothesis is based on an observed pattern or ATT&CK technique.',
                'Wazuh queries return evidence supporting or refuting the hypothesis.',
              ],
            },
            independentPractice: {
              task: 'Formulate a threat hunting hypothesis based on observed unusual outbound DNS traffic, following an ATT&CK technique, then use Wazuh queries to search for corroborating evidence across log sources.',
              hints: [
                'Use the ATT&CK framework to identify relevant techniques.',
                'Search for DNS exfiltration patterns in the Wazuh log data.',
              ],
            },
            verification: {
              criteria: [
                'You can formulate a threat hunting hypothesis.',
                'You can execute Wazuh queries to test the hypothesis.',
              ],
              howToCheck: 'Formulate a hypothesis and execute Wazuh queries to test it, verifying the correct approach.',
            },
            commonMistakes: [
              {
                mistake: 'Formulating hypotheses without data foundation; hypotheses should be data-informed.',
                whyItOccurs: 'Hunting without analyzing the data first can lead to unfocused searches.',
                howToAvoid: 'Always review baseline data and existing alerts before formulating a hypothesis.',
              },
              {
                mistake: 'Giving up too quickly if the initial query returns no results.',
                whyItOccurs: 'Threat hunting often requires iterative querying and refinement.',
                howToAvoid: 'Refine the hypothesis and queries based on initial results, then search again.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the difference between threat hunting and incident response?',
                'How does the ATT&CK framework guide threat hunting?',
                'What makes a good hunting hypothesis?',
              ],
              answers: [
                'Threat hunting is proactive; incident response is reactive after an alert.',
                'ATT&CK provides a framework of tactics and techniques to structure hunting hypotheses.',
                'A good hypothesis is data-informed, testable, and aligned with observed patterns or known techniques.',
              ],
            },
            notesPrompt: 'Document the hunting hypothesis, the Wazuh queries used, and the results (confirming or refuting the hypothesis). Note any patterns observed and suggestions for future hunts.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
          {
            id: 'lesson-03-01-12',
            title: 'SOAR Integration and Automation',
            moduleId: 'module-03-01-01',
            toolId: 'tool-03-01',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Integrate Wazuh with SOAR platforms for automated incident response.',
              'Design automated playbooks for common incident types.',
              'Evaluate the benefits and challenges of SOC automation.',
            ],
            theory: 'Security Orchestration, Automation, and Response (SOAR) platforms integrate with SIEMs like Wazuh to automate incident response playbooks. Common automated tasks include alert enrichment, containment actions, and notification workflows. Automation reduces analyst workload and ensures consistent response to recurring incident types.',
            toolOverview: {
              whatItIs: 'SOAR integration and automation with Wazuh.',
              whyItExists: 'Extends SOC capabilities by automating repetitive tasks and enabling faster response to common incident types. Essential for scaling SOC operations.',
              problemsItSolves: ['Analyst workload overload', 'Slow response to recurring incidents', 'Inconsistent response to similar incidents'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Playbook automation', 'Alert enrichment', 'Integration with ticketing and ticketing systems', 'Workflow orchestration'],
              strengths: ['Reduced analyst workload', 'Faster response times', 'Consistent incident handling'],
              limitations: ['Initial setup and configuration effort', 'Complexity of playbook development', 'Dependence on integration APIs'],
              professionalUse: 'SOC scaling, automated response, incident orchestration, operational efficiency.',
              comparisonWithSimilar: 'Commercial SOAR platforms (e.g., Palo Alto Cortex XSOAR, Microsoft Sentinel) provide extensive automation capabilities. Wazuh offers open-source integration flexibility.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Design a simple automation playbook',
                  description: 'Design a playbook that automatically enriches a Wazuh alert with geo-ip data and sends a notification to a Slack channel when a high-severity alert triggers.',
                  purpose: 'Learn to design a automation playbook.',
                },
                {
                  step: 2,
                  title: 'Evaluate automation benefits',
                  description: 'Compare the mean time to respond (MTTR) for incidents handled manually vs. those handled by the automation playbook over a sample period.',
                  purpose: 'Learn to evaluate automation benefits.',
                },
              ],
              expectedObservations: [
                'The playbook design includes enrichment steps and notification configuration.',
                'The MTTR comparison shows the impact of automation.',
              ],
            },
            independentPractice: {
              task: 'Design a playbook that automatically enriches a Wazuh high-severity alert with source IP geo-location and sends a notification to a specified webhook. Describe how you would measure the MTTR improvement.',
              hints: [
                'Use Wazuh\'s integration capabilities or external APIs for geo-location.',
                'Configure the webhook notification in the SOAR or automation platform.',
                'Compare MTTR for a sample of manual vs. automated incidents.',
              ],
            },
            verification: {
              criteria: [
                'You can design a simple automation playbook.',
                'You can evaluate the benefits of SOC automation.',
              ],
              howToCheck: 'Design the playbook and describe the MTTR measurement approach, verifying the correct approach.',
            },
            commonMistakes: [
              {
                mistake: 'Automating without proper validation; automated actions may have unintended consequences.',
                whyItOccurs: 'Automated responses can escalate situations or cause false positive actions.',
                howToAvoid: 'Always validate automation in a test environment before deploying to production.',
              },
              {
                mistake: 'Over-automating too quickly; complex incidents may require human decision-making.',
                whyItOccurs: 'Not all incidents are suitable for automation, especially those requiring contextual analysis.',
                howToAvoid: 'Start with simple, high-frequency automations and gradually expand.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is SOAR and how does it integrate with Wazuh?',
                'What are the benefits of SOC automation?',
                'What should be considered before automating incident response?',
              ],
              answers: [
                'SOAR (Security Orchestration, Automation, and Response) platforms integrate with SIEMs to automate incident response playbooks.',
                'Benefits include reduced analyst workload, faster response times, and consistent incident handling.',
                'Validate automation in test environments; avoid automating complex incidents; start with high-frequency, low-risk automations.',
              ],
            },
            notesPrompt: 'Document the playbook design, the automation steps, and the evaluation findings. Note any challenges encountered and lessons learned about SOC automation.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
        ],
      },
    ],
    order: 1,
  },
  {
    id: 'tool-03-02',
    name: 'Splunk',
    description: 'Leading SIEM platform. Search, analyze, and visualize machine-generated data at scale. Enterprise-grade log management and correlation.',
    domainId: 'domain-03',
    category: 'SIEM',
    color: '#8b5cf6',
    difficulty: 'Advanced',
    estimatedSessions: 10,
    modules: [
      {
        id: 'module-03-02-01',
        title: 'SOC Operations and Workflow',
        description: 'Introduction to SOC operations using Splunk.',
        lessons: [
          {
            id: 'lesson-03-02-01',
            title: 'SOC Operations and Workflow',
            moduleId: 'module-03-02-01',
            toolId: 'tool-03-02',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Understand the daily operations of a Security Operations Center using Splunk.',
              'Learn the typical workflow for handling security events in Splunk.',
              'Identify the key roles and responsibilities in a SOC team.',
            ],
            theory: 'A Security Operations Center (SOC) is a centralized facility where security analysts monitor and analyze security events on a continuous basis. Splunk is a leading SIEM platform that enables searching, analyzing, and visualizing machine-generated data at scale. The SOC workflow typically involves monitoring alert feeds, triaging alerts, investigating incidents, and documenting findings. Key roles include SOC analysts, team leads, and incident handlers. Understanding the workflow is essential for efficient incident response and maintaining security posture.',
            toolOverview: {
              whatItIs: 'Splunk is a leading SIEM platform for searching, analyzing, and visualizing machine-generated data at scale.',
              whyItExists: 'Provides enterprise-grade log management and correlation capabilities essential for large-scale security operations. Essential for organizations requiring scalable log management and advanced analytics.',
              problemsItSolves: ['Scalable log management', 'Advanced analytics at scale', 'Correlation of events across disparate sources', 'Visualization and reporting'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Search and analytics', 'Data correlation', 'Dashboards and visualizations', 'Alerting and alert management', 'Enterprise-scale indexing'],
              strengths: ['Scalability for large environments', 'Powerful search language', 'Extensive ecosystem and add-ons', 'Strong visual reporting'],
              limitations: ['Licensing costs can be high for large deployments', 'Steep learning curve for the search language', 'Resource-intensive indexing'],
              professionalUse: 'SOC monitoring, threat detection, incident investigation, compliance reporting, operational analytics.',
              comparisonWithSimilar: 'Open-source SIEMs like Wazuh, ELK, and OpenSearch provide similar capabilities without licensing costs. Splunk offers enterprise-grade support, scalability, and a vast ecosystem.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Access Splunk Web UI',
                  description: 'Launch Splunk Web typically at http://localhost:8000.',
                  purpose: 'Learn to access the Splunk interface.',
                },
                {
                  step: 2,
                  title: 'Execute a basic search',
                  description: 'Use the search bar to run `index=main | head 10` to view the first 10 events.',
                  purpose: 'Learn basic search.',
                },
                {
                  step: 2,
                  title: 'View the search results',
                  description: 'Examine the search results table and navigate the UI.',
                  purpose: 'Learn to navigate the results.',
                },
              ],
              expectedObservations: [
                'Splunk Web UI is accessible at the default URL.',
                'The search bar accepts SPL (Spl Search Language) commands.',
                'The results table displays events with fields and timestamps.',
              ],
            },
            independentPractice: {
              task: 'Access Splunk Web at localhost:8000, execute the search `index=main | head 10`, and examine the first 10 events in the results table.',
              hints: [
                'Use the default URL http://localhost:8000.',
                'The search language is SPL (Splunk Processing Language).',
              ],
            },
            verification: {
              criteria: [
                'You can access the Splunk Web UI.',
                'You can execute a basic search and view results.',
              ],
              howToCheck: 'Access Splunk Web, execute the search, and verify the results are displayed.',
            },
            commonMistakes: [
              {
                mistake: 'Unable to access Splunk Web due to service not running or incorrect URL.',
                whyItOccurs: 'The Splunk service may not be running, or the URL may be different (e.g., https with SSL).',
                howToAvoid: 'Ensure the Splunk service is running (typically via `splunk start` or similar). Check the documentation for the correct URL and authentication.',
              },
              {
                mistake: 'Forgetting to prepend `index=` to narrow the search scope.',
                whyItOccurs: 'Without an index directive, the search may be very slow or return no results.',
                howToAvoid: 'Always start with `index=main` (or your desired index) to scope the search.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you access Splunk Web?',
                'What is the basic search syntax?',
                'What does `index=main` do?',
              ],
              answers: [
                'Typically at http://localhost:8000 (or https with SSL).',
                'Use the search bar and SPL commands, e.g., `index=main | head 10`.',
                'Narrows the search to the specified index, improving performance and relevance.',
              ],
            },
            notesPrompt: 'Document access method, URL, and any authentication required. Note the search language (SPL) and any initial findings.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
          {
            id: 'lesson-03-02-02',
            title: 'Search and Filtering',
            moduleId: 'module-03-02-01',
            toolId: 'tool-03-02',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Execute SPL searches to filter and retrieve security events.',
              'Use field filtering and value extraction.',
              'Apply time range filters.',
            ],
            theory: 'Splunk Processing Language (SPL) is the query language for Splunk. It enables searching, filtering, and transforming data. Key concepts include search commands, field extraction, and time range specification. Understanding SPL is essential for effective log analysis and alert creation.',
            toolOverview: {
              whatItIs: 'Splunk Processing Language (SPL) for search and filtering.',
              whyItExists: 'Provides the query language needed to extract value from Splunk\'s indexed data. Essential for analysts to retrieve specific events and identify patterns.',
              problemsItSolves: ['Retrieving specific events from large datasets', 'Filtering by field values', 'Time-based analysis'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Search commands', 'Field extraction', 'Time range specification', 'Result transformation'],
              strengths: ['Expressive and powerful query language', 'Extensive command reference', 'Real-time and historical search'],
              limitations: ['Learning SPL requires practice', 'Complex queries can be resource-intensive', 'Syntax errors are common for beginners'],
              professionalUse: 'Log analysis, threat hunting, alert creation, operational reporting.',
              comparisonWithSimilar: 'Splunk SPL is proprietary; other SIEMs use different query languages (e.g., KQL for Elastic/Security, QRadar SPL). Mastery of SPL provides a competitive advantage in the job market.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Search for authentication failures',
                  description: 'Run `index=wazuh_auth | search status=failed | table _time, host, user`.',
                  purpose: 'Learn to search for specific events.',
                },
                {
                  step: 2,
                  title: 'Filter by time range',
                  description: 'Use the time range picker or `earliest=-24h latest=now` to filter events from the last 24 hours.',
                  purpose: 'Learn time range filtering.',
                },
              ],
              expectedObservations: [
                'The search returns events matching the criteria.',
                'The table displays the specified fields: _time, host, user.',
                'The time range filter limits the results to the last 24 hours.',
              ],
            },
            independentPractice: {
              task: 'Execute a search for authentication failures in the last 24 hours: `index=wazuh_auth | search status=failed | table _time, host, user`. Observe the results and note any patterns.',
              hints: [
                'Replace `wazuh_auth` with your actual index name if different.',
                'The `table` command displays only the specified fields.',
              ],
            },
            verification: {
              criteria: [
                'You can search for authentication failures.',
                'You can filter by time range.',
              ],
              howToCheck: 'Execute the search and verify the results display authentication failures within the specified time range.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting the `index=` clause, resulting in slow or empty searches.',
                whyItOccurs: 'Searching without an index directive scans all data, which is inefficient and may return no results.',
                howToAvoid: 'Always begin searches with `index=<name>` to scope the search to the relevant index.',
              },
              {
                mistake: 'Misusing the time range picker alongside explicit time modifiers.',
                whyItOccurs: 'Using both can lead to conflicting time ranges or unexpected results.',
                howToAvoid: 'Use either the time range picker in the UI or explicit `earliest`/`latest` modifiers in the search, not both simultaneously for the same scope.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of `index=`?',
                'How do you filter by a specific field value?',
                'How do you filter by time range?',
              ],
              answers: [
                'Narrows the search to the specified index, improving performance and relevance.',
                'Use `field=value` or `search field=value` to filter by a field value.',
                'Use the time range picker or `earliest=-24h latest=now` to filter by time.',
              ],
            },
            notesPrompt: 'Document search queries, results, and any patterns observed. Note any configuration requirements for your specific index names.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
          {
            id: 'lesson-03-02-03',
            title: 'Dashboards and Visualizations',
            moduleId: 'module-03-02-01',
            toolId: 'tool-03-02',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Create dashboards and visualizations in Splunk.',
              'Display key security metrics and trends.',
              'Configure real-time monitoring.',
            ],
            theory: 'Splunk dashboards provide visual representations of search results, enabling analysts to monitor security metrics and trends at a glance. Dashboards can include tables, charts, gauges, and maps. Real-time monitoring allows analysts to see events as they occur, essential for incident response.',
            toolOverview: {
              whatItIs: 'Splunk dashboards and visualizations.',
              whyItExists: 'Provides a visual interface for monitoring security metrics and trends. Essential for SOC operations and stakeholder reporting.',
              problemsItSolves: ['Monitoring security metrics at a glance', 'Presenting data to stakeholders', 'Real-time incident awareness'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Dashboard editor', 'Charts (line, bar, pie)', 'Gauges', 'Real-time updates', 'Visualization types'],
              strengths: ['Customizable dashboards', 'Real-time data visualization', 'Stakeholder-friendly presentations'],
              limitations: ['Dashboard performance can degrade with complex visualizations or large data volumes', 'Configuration requires familiarity with the dashboard editor'],
              professionalUse: 'SOC monitoring dashboards, executive summaries, compliance reporting, real-time threat awareness.',
              comparisonWithSimilar: 'Power BI, Tableau, and Grafana provide similar visualization capabilities. Splunk dashboards are integrated with the SIEM data, offering seamless correlation with search and alerting.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create a simple dashboard',
                  description: 'In Splunk, use the "Create dashboard" option and add a chart visualizing the count of events by hour over the last 24 hours.',
                  purpose: 'Learn to create a dashboard.',
                },
                {
                  step: 2,
                  title: 'Add a visualization',
                  description: 'Select a visualization type (e.g., bar chart) and configure the data source using a search query.',
                  purpose: 'Learn to add a visualization.',
                },
              ],
              expectedObservations: [
                'The dashboard is created and displays the chart.',
                'The chart visualizes event counts by hour.',
              ],
            },
            independentPractice: {
              task: 'Create a dashboard panel visualizing the count of authentication failure events by hour over the last 24 hours. Use the search `index=wazuh_auth | search status=failed | timechart span=1h count`.',
              hints: [
                'Use the `timechart` command to generate time-based charts.',
                'Use `span=1h` to set the interval to hourly.',
              ],
            },
            verification: {
              criteria: [
                'You can create a dashboard panel.',
                'You can configure a timechart visualization.',
              ],
              howToCheck: 'Create the dashboard panel and verify the visualization displays correctly.',
            },
            commonMistakes: [
              {
                mistake: 'Creating dashboards with too many complex visualizations, impacting performance.',
                whyItOccurs: 'Too many or too complex visualizations can slow down dashboard loading and rendering.',
                howToAvoid: 'Keep dashboards focused and use simpler visualizations when possible.',
              },
              {
                mistake: 'Failing to refresh or set the dashboard to real-time mode.',
                whyItOccurs: 'Dashboards default to historical search mode; real-time mode requires additional configuration.',
                howToAvoid: 'Check the dashboard settings and enable real-time mode if current data is needed.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you create a dashboard in Splunk?',
                'What visualization types are available?',
                'How do you enable real-time monitoring?',
              ],
              answers: [
                'Use the "Create dashboard" option in the Splunk Web UI.',
                'Available types include line, bar, pie, gauges, and maps.',
                'Enable real-time mode by clicking the "Real-time" toggle or modifying the search to use `search real-time`.',
              ],
            },
            notesPrompt: 'Document the dashboard created, visualization type, and any configuration settings. Note the intended audience and any performance considerations.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-02-04',
            title: 'Splunk Alerting and Alert Management',
            moduleId: 'module-03-02-01',
            toolId: 'tool-03-02',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Configure alerts in Splunk to trigger on specific conditions.',
              'Manage alert actions (email, notable events, scripts).',
              'Tune alert thresholds to reduce alert fatigue.',
            ],
            theory: 'Splunk alerts monitor search results and trigger actions when conditions are met. Actions can include sending email notifications, creating notable events in the Splunk Phantom or SOAR integration, or running scripts. Tuning alert thresholds is critical for reducing alert fatigue and ensuring that critical threats receive prompt attention.',
            toolOverview: {
              whatItIs: 'Splunk alerting and alert management.',
              whyItExists: 'Provides automated monitoring and notification of security events. Essential for SOC operations to ensure that critical threats receive prompt attention without overwhelming analysts.',
              problemsItSolves: ['Automated event monitoring', 'Notification of critical issues', 'Reducing manual monitoring overhead'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Alert conditions (search-based)', 'Alert actions (email, notable events, scripts)', 'Alert throttling and cooldown'],
              strengths: ['Automated monitoring', 'Configurable actions', 'Throttling to reduce fatigue'],
              limitations: ['Alert fatigue if thresholds are not tuned', 'Complex configuration for advanced actions', 'May require integration with SOAR platforms for advanced workflows'],
              professionalUse: 'SOC alerting, incident notification, automated response triggers, compliance monitoring.',
              comparisonWithSimilar: 'Commercial SIEMs provide similar alerting capabilities. Wazuh offers built-in alerting with simpler configuration. Splunk provides enterprise-grade flexibility and integration options.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create a simple alert',
                  description: 'In Splunk, navigate to "Alerting" and create a simple alert: search `index=wazuh_auth | search status=failed | count>5` within 5 minutes, and configure the action to send an email.',
                  purpose: 'Learn to create an alert.',
                },
                {
                  step: 2,
                  title: 'Configure alert action',
                  description: 'Set the alert action to send an email to security-team@example.com when the alert triggers.',
                  purpose: 'Learn to configure alert actions.',
                },
              ],
              expectedObservations: [
                'The alert is created with the specified search condition.',
                'The alert action is configured to send an email.',
              ],
            },
            independentPractice: {
              task: 'Create an alert for authentication failures exceeding 5 events in 5 minutes, and configure the action to send an email notification.',
              hints: [
                'Use the "Save As" > "Alert" option in the search results.',
                'Configure the alert action under "Actions" > "Email".',
              ],
            },
            verification: {
              criteria: [
                'You can create a simple alert.',
                'You can configure an alert action to send an email.',
              ],
              howToCheck: 'Create the alert and verify the action is configured to send email.',
            },
            commonMistakes: [
              {
                mistake: 'Setting thresholds too low, resulting in alert fatigue.',
                whyItOccurs: 'Alerts trigger too frequently, overwhelming analysts with notifications.',
                howToAvoid: 'Start with conservative thresholds and tune based on observed activity and organizational tolerance.',
              },
              {
                mistake: 'Failing to test the alert action before relying on it.',
                whyItOccurs: 'The email action may be misconfigured (wrong recipient, SMTP server issues).',
                howToAvoid: 'Send a test email or use a dry-run option if available to verify the action works.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you create an alert in Splunk?',
                'What actions can alerts trigger?',
                'How do you tune alerts to reduce fatigue?',
              ],
              answers: [
                'Use "Save As" > "Alert" from the search results.',
                'Actions include email, notable events, and running scripts.',
                'Tune thresholds based on observed activity and organizational tolerance; use cooldown and throttling features.',
              ],
            },
            notesPrompt: 'Document the alert created, action configured, and any testing performed. Note the threshold settings and any tuning adjustments made.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-02-05',
            title: 'Correlation and Common Event Patterns',
            moduleId: 'module-03-02-01',
            toolId: 'tool-03-02',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Identify common event patterns and correlate events across different sources.',
              'Use SPL commands to correlate events from multiple indexes.',
              'Recognize indicators of compromise (IOCs) in Splunk data.',
            ],
            theory: 'Correlating events across different indexes and sources is essential for identifying complex attacks and IOCs. SPL provides commands like `join`, `append`, `stats`, and `transaction` to correlate events. Recognizing IOCs (e.g., suspicious IP addresses, unusual usernames, abnormal port activity) enables proactive threat hunting.',
            toolOverview: {
              whatItIs: 'Correlation and IOC identification in Splunk.',
              whyItExists: 'Enables analysts to identify complex attacks and IOCs that may not be apparent from single-event analysis. Essential for threat hunting and incident response.',
              problemsItSolves: ['Identifying multi-stage attacks', 'Detecting IOCs', 'Cross-index correlation'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Join and append commands', 'Stats and transaction commands', 'IOC identification and tracking'],
              strengths: ['Powerful correlation capabilities', 'Supports threat hunting', 'Identifies patterns across data sources'],
              limitations: ['Complex queries can be resource-intensive', 'Requires knowledge of SPL correlation commands', 'IOC identification may produce false positives'],
              professionalUse: 'Threat hunting, incident response, IOC tracking, cross-incident analysis.',
              comparisonWithSimilar: 'Correlation rules in other SIEMs (e.g., Wazuh, QRadar) provide similar capabilities. Splunk\'s SPL offers flexible and powerful correlation with a steep learning curve.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Correlate events from two indexes',
                  description: 'Use the `join` command to correlate web server events (index=web) with authentication events (index=wazuh_auth) on the common field host.',
                  purpose: 'Learn to correlate events.',
                },
                {
                  step: 2,
                  title: 'Identify IOCs',
                  description: 'Search for suspicious IP addresses or usernames known to be associated with attacks, using a lookup table or manual search.',
                  purpose: 'Learn to identify IOCs.',
                },
              ],
              expectedObservations: [
                'The `join` command combines events from both indexes based on the host field.',
                'IOCs (suspicious IPs/usernames) are identified and can be saved for future reference.',
              ],
            },
            independentPractice: {
              task: 'Use the `join` command to correlate web server events (index=web) with authentication events (index=wazuh_auth) on the common field host. Then search for a known suspicious IP address from a lookup table or manual list.',
              hints: [
                'Use `index=web | join host [index=wazuh_auth | search ...]` to correlate.',
                'Use a lookup file or manual search for IOCs.',
              ],
            },
            verification: {
              criteria: [
                'You can correlate events from two indexes using `join`.',
                'You can identify IOCs in Splunk data.',
              ],
              howToCheck: 'Execute the join command and the IOC search, and verify the correct results are returned.',
            },
            commonMistakes: [
              {
                mistake: 'Using `join` without considering performance on large datasets.',
                whyItOccurs: 'The `join` command can be resource-intensive when correlating large indexes.',
                howToAvoid: 'Use `append` or `stats`/`transaction` when appropriate, and test query performance on subsets of data.',
              },
              {
                mistake: 'Over-relying on IOC lists without contextual analysis.',
                whyItOccurs: 'IOCs may be stale or irrelevant to the current environment, leading to false positives.',
                howToAvoid: 'Always correlate IOC findings with environment-specific context and additional evidence.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What SPL commands are used for correlation?',
                'How do you identify IOCs in Splunk?',
                'What are the risks of using `join` on large datasets?',
              ],
              answers: [
                'SPL commands for correlation include `join`, `append`, `stats`, and `transaction`.',
                'IOCs are identified through searches for known suspicious IPs, usernames, or patterns, often using lookup tables.',
                'The `join` command can be resource-intensive; consider `append`, `stats`, or `transaction` as alternatives.',
              ],
            },
            notesPrompt: 'Document correlation queries, results, and any IOCs identified. Note any performance considerations and how the correlation analysis informed the investigation.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-02-06',
            title: 'Advanced SPL Commands',
            moduleId: 'module-03-02-01',
            toolId: 'tool-03-02',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use stats command for aggregation and statistics.',
              'Use transaction command for grouping events into logical sessions.',
              'Identify patterns in large datasets.',
            ],
            theory: 'The stats command is used for aggregation operations such as count, sum, average, and other statistical calculations over grouped fields. The transaction command groups events based on common fields, enabling analysis of multi-step processes such as login sessions or command sequences.',
            toolOverview: {
              whatItIs: 'Splunk stats and transaction commands.',
              whyItExists: 'Enables complex data analysis and transformation beyond simple filtering and counting. Essential for identifying patterns in large security datasets.',
              problemsItSolves: ['Aggregating security events by field', 'Analyzing multi-step event sequences', 'Identifying patterns in large datasets'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Aggregation functions (count, sum, avg, etc.)', 'Transaction grouping', 'Field summarization'],
              strengths: ['Powerful aggregation capabilities', 'Enables multi-event analysis', 'Handles large datasets'],
              limitations: ['Can be resource-intensive on very large datasets', 'Transaction grouping may produce unexpected results if not carefully configured'],
              professionalUse: 'Security metrics generation, incident analysis, threat hunting, operational reporting.',
              comparisonWithSimilar: 'SQL GROUP BY provides similar aggregation. Splunk stats offers simplified syntax and integration with other SPL commands.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Calculate events per hour',
                  description: 'Run `index=wazuh_auth | stats count by hour=_time | timechart span=1h count`.',
                  purpose: 'Learn to use stats with timechart.',
                },
                {
                  step: 2,
                  title: 'Analyze login sessions',
                  description: 'Run `index=wazuh_auth | transaction startswith=event=login endswith=event=logout | stats count by user host`.',
                  purpose: 'Learn to use transaction for session analysis.',
                },
              ],
              expectedObservations: [
                'The timechart visualizes event counts over time.',
                'The transaction command groups login/logout events into sessions.',
              ],
            },
            independentPractice: {
              task: 'Use stats to calculate the total number of authentication events per day over the last month, then use transaction to identify unique login sessions for a specific user.',
              hints: [
                'Use `stats count by _date_wday` for daily counts.',
                'Use `transaction` with `startswith` and `endswith` to group events.',
              ],
            },
            verification: {
              criteria: [
                'You can use stats for aggregation.',
                'You can use transaction for session analysis.',
              ],
              howToCheck: 'Execute the stats and transaction commands and verify the correct output.',
            },
            commonMistakes: [
              {
                mistake: 'Using transaction on very large datasets without limiting the search.',
                whyItOccurs: 'The transaction command can be resource-intensive when processing large volumes of events.',
                howToAvoid: 'Limit the search with time ranges and filters before applying transaction.',
              },
              {
                mistake: 'Misunderstanding the difference between stats and transaction.',
                whyItOccurs: 'stats produces aggregated data; transaction groups individual events into logical sessions.',
                howToAvoid: 'Remember: stats produces summary values; transaction groups raw events.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of the stats command?',
                'How does the transaction command work?',
                'When should you use stats vs. transaction?',
              ],
              answers: [
                'The stats command performs aggregation operations on fields.',
                'The transaction command groups events based on common field values into logical sessions.',
                'Use stats for aggregated analysis; use transaction when you need to see the sequence of events for individual cases.',
              ],
            },
            notesPrompt: 'Document stats and transaction queries you use. Note the performance considerations and the difference between aggregation and session grouping.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-02-07',
            title: 'Table and Pivot Transformations',
            moduleId: 'module-03-02-01',
            toolId: 'tool-03-02',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use table command to format search results.',
              'Use pivot command to restructure data for analysis.',
              'Create comparative reports from security data.',
            ],
            theory: 'The table command formats search results into a tabular format, allowing control over which fields are displayed and how they are sorted. The pivot command restructures data by turning unique values into columns, enabling comparative analysis across categories.',
            toolOverview: {
              whatItIs: 'Splunk table and pivot transformations.',
              whyItExists: 'Provides data formatting capabilities essential for creating readable reports and comparative analysis. Essential for presenting security findings in a clear, organized manner.',
              problemsItSolves: ['Formatting raw search results', 'Comparing categories side-by-side', 'Creating structured reports'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Field selection and ordering', 'Sorting and formatting', 'Pivot operation'],
              strengths: ['Readable output format', 'Comparative analysis capability', 'Report-ready formatting'],
              limitations: ['Pivot may produce empty cells if data is missing', 'Table formatting limited to displayed fields'],
              professionalUse: 'Security reports, comparative analysis, operational dashboards, stakeholder presentations.',
              comparisonWithSimilar: 'Python pandas provides similar data transformation capabilities. Splunk table and pivot offer integrated, no-code formatting within the SPL environment.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Format search results as a table',
                  description: 'Run `index=wazuh_auth | table _time host user status` to display only the specified fields.',
                  purpose: 'Learn to use the table command.',
                },
                {
                  step: 2,
                  title: 'Create a pivot table',
                  description: 'Run `index=wazuh_auth | pivot count over user by _sns as status` to create a pivot table showing user status counts.',
                  purpose: 'Learn to use the pivot command.',
                },
              ],
              expectedObservations: [
                'The table command displays only the specified fields in a formatted table.',
                'The pivot command creates a matrix showing user status counts.',
              ],
            },
            independentPractice: {
              task: 'Use the table command to display _time, host, and severity from a Wazuh alert search. Then use the pivot command to create a table showing alert counts by severity for each host.',
              hints: [
                'Use `table field1 field2 ...` to select and display specific fields.',
                'Use `pivot count over user by _sns as status` to create a pivot table showing user status counts.',
              ],
            },
            verification: {
              criteria: [
                'You can use the table command to format results.',
                'You can use the pivot command to restructure data.',
              ],
              howToCheck: 'Execute the table and pivot commands and verify the correct output.',
            },
            commonMistakes: [
              {
                mistake: 'Using pivot when data is sparse; may produce many empty cells.',
                whyItOccurs: 'The pivot command creates columns for all unique values, which may not exist in every row.',
                howToAvoid: 'Review the data distribution before applying pivot, or use where clauses to filter values.',
              },
              {
                mistake: 'Forgetting to specify fields in the table command; default display may include too many or too few fields.',
                whyItOccurs: 'The default table display may include system fields or exclude important ones.',
                howToAvoid: 'Always explicitly specify the fields you want to display with the table command.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What does the table command do?',
                'How does the pivot command restructure data?',
                'What are the limitations of the pivot command?',
              ],
              answers: [
                'The table command formats search results into a tabular format, allowing control over which fields are displayed.',
                'The pivot command restructures data by turning unique values into columns for comparative analysis.',
                'Pivot may produce empty cells if the combined field values are not present in every row.',
              ],
            },
            notesPrompt: 'Document table and pivot queries you use. Note any data sparsity issues and how you handled them.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-02-08',
            title: 'Real-time Monitoring and Alerts',
            moduleId: 'module-03-02-01',
            toolId: 'tool-03-02',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Configure real-time monitoring using Splunk searches.',
              'Set up real-time alerts for security events.',
              'Visualize real-time data in dashboards.',
            ],
            theory: 'Splunk real-time monitoring enables analysts to see events as they occur, essential for incident response. Real-time searches use the `search real-time` command or the real-time toggle in the UI. Alerts can be configured to trigger when specific conditions are met in real-time data.',
            toolOverview: {
              whatItIs: 'Splunk real-time monitoring and alerts.',
              whyItExists: 'Provides continuous awareness of security events as they happen. Critical for incident response and timely threat mitigation.',
              problemsItSolves: ['Delayed threat detection', 'Lack of real-time situational awareness', 'Slow response to emerging threats'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Real-time search toggle', 'Real-time alert configuration', 'Real-time dashboard panels'],
              strengths: ['Immediate event visibility', 'Automated real-time alerts', 'Real-time dashboard integration'],
              limitations: ['Real-time searches can be resource-intensive', 'May have a slight delay in event processing', 'Not suitable for all use cases (e.g., historical analysis)'],
              professionalUse: 'SOC real-time monitoring, incident response, threat mitigation, operational awareness.',
              comparisonWithSimilar: 'Commercial SIEMs provide real-time monitoring capabilities. Splunk offers flexible real-time search and alerting with extensive configuration options.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Execute a real-time search',
                  description: 'Run `index=wazuh_auth | search real-time` to monitor authentication events as they occur.',
                  purpose: 'Learn to execute real-time search.',
                },
                {
                  step: 2,
                  title: 'Create a real-time alert',
                  description: 'Configure an alert on a real-time search for repeated failed logins, triggering a notification when 5 failures occur within 1 minute.',
                  purpose: 'Learn to create a real-time alert.',
                },
              ],
              expectedObservations: [
                'The real-time search updates as new events arrive.',
                'The real-time alert triggers a notification when the condition is met.',
              ],
            },
            independentPractice: {
              task: 'Execute a real-time search for authentication failures and configure an alert to trigger when 5 failures occur within 1 minute. Test the alert by generating the specified number of failures.',
              hints: [
                'Use ` | search real-time` in the search bar or toggle the real-time switch.',
                'Configure the alert action under "Actions" > "Email".',
              ],
            },
            verification: {
              criteria: [
                'You can execute a real-time search.',
                'You can configure a real-time alert.',
              ],
              howToCheck: 'Execute the real-time search and verify the alert triggers correctly.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to limit real-time search scope; can process excessive event data.',
                whyItOccurs: 'Real-time searches without filters can process large volumes of events, impacting performance.',
                howToAvoid: 'Always include relevant index, source, or sourcetype filters in real-time searches.',
              },
              {
                mistake: 'Setting alert thresholds too low, causing alert fatigue.',
                whyItOccurs: 'Alerts trigger too frequently, overwhelming analysts.',
                howToAvoid: 'Start with conservative thresholds and tune based on observed activity.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you execute a real-time search in Splunk?',
                'How do you configure a real-time alert?',
                'What are the limitations of real-time monitoring?',
              ],
              answers: [
                'Use ` | search real-time` or toggle the real-time switch in the UI.',
                'Configure alerts via "Save As" > "Alert" with real-time search conditions.',
                'Real-time searches can be resource-intensive and may have slight processing delays; not suitable for all use cases.',
              ],
            },
            notesPrompt: 'Document the real-time search and alert configuration. Note any performance considerations and the effectiveness of the alert thresholds.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-02-09',
            title: 'Threat Intelligence Integration',
            moduleId: 'module-03-02-01',
            toolId: 'tool-03-02',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Integrate threat intelligence feeds into Splunk searches.',
              'Enrich events with external threat intelligence indicators.',
              'Use threat intelligence to prioritize and investigate incidents.',
            ],
            theory: 'Threat intelligence feeds provide curated indicators of compromise (IOCs) such as malicious IP addresses, domains, and hashes. Integrating these feeds into Splunk allows analysts to automatically enrich events, identify known threats, and prioritize investigations. Splunk\'s threat intelligence capabilities include lookups, search commands, and dashboard integrations.',
            toolOverview: {
              whatItIs: 'Threat intelligence integration in Splunk.',
              whyItExists: 'Enables analysts to correlate internal event data with external threat intelligence, improving detection and response. Essential for modern SOC operations.',
              problemsItSolves: ['Inability to correlate with external IOCs', 'Limited visibility into known threats', 'Manual IOC checking is time-consuming'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['IOC lookups', 'Automatic enrichment', 'Threat intelligence dashboards'],
              strengths: ['Access to curated IOC data', 'Automatic event enrichment', 'Improved prioritization of investigations'],
              limitations: ['IOC data may become outdated', 'Integration setup may require configuration', 'False positives from outdated or incorrect IOCs'],
              professionalUse: 'Threat hunting, incident prioritization, IOC tracking, proactive defense.',
              comparisonWithSimilar: 'Other SIEMs provide threat intelligence integration. Splunk offers extensive lookup and enrichment capabilities with a steep but powerful learning curve.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Upload a threat intelligence lookup',
                  description: 'Upload a CSV file containing malicious IP addresses and configure Splunk to use it for lookups.',
                  purpose: 'Learn to upload threat intelligence.',
                },
                {
                  step: 2,
                  title: 'Enrich events with threat data',
                  description: 'Use the `lookup` command to enrich Wazuh alert events with malicious IP addresses from the lookup table.',
                  purpose: 'Learn to enrich events with threat data.',
                },
              ],
              expectedObservations: [
                'The CSV file is uploaded and configured as a lookup table.',
                'Events are enriched with matching IOC data (e.g., malicious flag).',
              ],
            },
            independentPractice: {
              task: 'Create a CSV file with 3 malicious IP addresses, upload it to Splunk as a lookup table, and use the `lookup` command to enrich a Wazuh alert search with malicious indicators.',
              hints: [
                'Use Splunk\'s "Lookups" > "Manage lookups" to upload the CSV.',
                'Use the format `lookup malicious_ips IP AS ip` to enrich events.',
              ],
            },
            verification: {
              criteria: [
                'You can upload a threat intelligence lookup table.',
                'You can enrich events with threat data using the lookup command.',
              ],
              howToCheck: 'Upload the CSV, execute the lookup command, and verify the events are enriched.',
            },
            commonMistakes: [
              {
                mistake: 'Using stale or incorrect threat intelligence data.',
                whyItOccurs: 'IOCs may be outdated or from unverified sources, leading to false positives or missed detections.',
                howToAvoid: 'Use reputable threat intelligence feeds and regularly update the lookup table.',
              },
              {
                mistake: 'Failing to handle cases where no match is found in the lookup.',
                whyItOccurs: 'Events without matching IOCs will not be enriched, which is expected but should be handled gracefully.',
                howToAvoid: 'Use the `match` parameter or `outputlookup` to manage unmatched events gracefully.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you upload a threat intelligence lookup to Splunk?',
                'How does the `lookup` command work?',
                'What are the risks of using stale IOC data?',
              ],
              answers: [
                'Use Splunk\'s "Lookups" > "Manage lookups" to upload a CSV file and configure it for field matching.',
                'The `lookup` command searches a local or downloaded lookup table and returns matching fields from the table.',
                'Stale IOC data may result in false positives (flagging legitimate activity) or false negatives (missing real threats).',
              ],
            },
            notesPrompt: 'Document the threat intelligence lookup configuration, the enrichment process, and any findings. Note the quality and source of the IOC data used.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
          {
            id: 'lesson-03-02-10',
            title: 'SOAR Integration and Automation',
            moduleId: 'module-03-02-01',
            toolId: 'tool-03-02',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Integrate Splunk with SOAR platforms for automated incident response.',
              'Design automated playbooks for common incident types.',
              'Evaluate the benefits and challenges of Splunk SOAR automation.',
            ],
            theory: 'SOAR (Security Orchestration, Automation, and Response) platforms integrate with Splunk to automate incident response playbooks. Common automated tasks include alert enrichment, containment actions, and notification workflows. Automation reduces analyst workload and ensures consistent response to recurring incident types. Splunk SOAR (formerly Phantom) provides extensive automation capabilities, while native Splunk alert actions can also automate responses.',
            toolOverview: {
              whatItIs: 'Splunk SOAR integration and automation.',
              whyItExists: 'Extends Splunk capabilities by automating repetitive tasks and enabling faster response to common incident types. Essential for scaling SOC operations.',
              problemsItSolves: ['Analyst workload overload', 'Slow response to recurring incidents', 'Inconsistent response to similar incidents'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Playbook automation', 'Alert enrichment', 'Integration with ticketing and ticketing systems', 'Workflow orchestration'],
              strengths: ['Reduced analyst workload', 'Faster response times', 'Consistent incident handling'],
              limitations: ['Initial setup and configuration effort', 'Complexity of playbook development', 'Dependence on integration APIs'],
              professionalUse: 'SOC scaling, automated response, incident orchestration, operational efficiency.',
              comparisonWithSimilar: 'Commercial SOAR platforms (e.g., Palo Alto Cortex XSOAR, Microsoft Sentinel) provide extensive automation capabilities. Splunk SOAR (formerly Phantom) offers extensive automation with native Splunk integration.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Design a simple automation playbook',
                  description: 'Design a playbook that automatically enriches a Splunk alert with geo-ip data and sends a notification to a Slack channel when a high-severity alert triggers.',
                  purpose: 'Learn to design a automation playbook.',
                },
                {
                  step: 2,
                  title: 'Evaluate automation benefits',
                  description: 'Compare the mean time to respond (MTTR) for incidents handled manually vs. those handled by the automation playbook over a sample period.',
                  purpose: 'Learn to evaluate automation benefits.',
                },
              ],
              expectedObservations: [
                'The playbook design includes enrichment steps and notification configuration.',
                'The MTTR comparison shows the impact of automation.',
              ],
            },
            independentPractice: {
              task: 'Design a playbook that automatically enriches a Splunk high-severity alert with source IP geo-location and sends a notification to a specified webhook. Describe how you would measure the MTTR improvement.',
              hints: [
                'Use Splunk SOAR or external APIs for geo-location.',
                'Configure the webhook notification in the SOAR or automation platform.',
                'Compare MTTR for a sample of manual vs. automated incidents.',
              ],
            },
            verification: {
              criteria: [
                'You can design a simple automation playbook.',
                'You can evaluate the benefits of Splunk SOAR automation.',
              ],
              howToCheck: 'Design the playbook and describe the MTTR measurement approach, verifying the correct approach.',
            },
            commonMistakes: [
              {
                mistake: 'Automating without proper validation; automated actions may have unintended consequences.',
                whyItOccurs: 'Automated responses can escalate situations or cause false positive actions.',
                howToAvoid: 'Always validate automation in a test environment before deploying to production.',
              },
              {
                mistake: 'Over-automating too quickly; complex incidents may require human decision-making.',
                whyItOccurs: 'Not all incidents are suitable for automation, especially those requiring contextual analysis.',
                howToAvoid: 'Start with simple, high-frequency automations and gradually expand.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is Splunk SOAR and how does it integrate with Splunk?',
                'What are the benefits of Splunk SOAR automation?',
                'What should be considered before automating incident response?',
              ],
              answers: [
                'Splunk SOAR (formerly Phantom) provides extensive automation capabilities and native Splunk integration.',
                'Benefits include reduced analyst workload, faster response times, and consistent incident handling.',
                'Validate automation in test environments; avoid automating complex incidents; start with high-frequency, low-risk automations.',
              ],
            },
            notesPrompt: 'Document the playbook design, the automation steps, and the evaluation findings. Note any challenges encountered and lessons learned about Splunk SOAR automation.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
        ],
      },
    ],
    order: 2,
  },
  {
    id: 'tool-03-03',
    name: 'Elastic Security',
    description: 'Part of the Elastic Stack. SIEM and endpoint security integration. Log analysis, threat detection, and response workflows.',
    domainId: 'domain-03',
    category: 'SIEM',
    color: '#06b6d4',
    difficulty: 'Intermediate',
    estimatedSessions: 8,
    modules: [
      {
        id: 'module-03-03-01',
        title: 'Elastic Security Fundamentals',
        description: 'Introduction to Elastic Security and basic setup.',
        lessons: [
          {
            id: 'lesson-03-03-01',
            title: 'Elastic Security Fundamentals',
            moduleId: 'module-03-03-01',
            toolId: 'tool-03-03',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Familiarize yourself with the Elastic Security interface.',
              'Understand the relationship between Elastic Security, Elastic Stack, and Kibana.',
              'Perform basic setup and configuration of Elastic Security.',
            ],
            theory: 'Elastic Security is part of the Elastic Stack, providing integrated SIEM and endpoint security capabilities. It combines the power of Elasticsearch, Logstash, and Kibana with pre-built security features to offer a unified platform for threat detection, investigation, and response. The interface provides access to security events, alerts, and investigation tools.',
            toolOverview: {
              whatItIs: 'Elastic Security is part of the Elastic Stack, providing SIEM and endpoint security capabilities.',
              whyItExists: 'Provides a unified platform for security monitoring and threat detection built on the Elastic Stack. Essential for organizations seeking to leverage Elastic\'s scalability for security use cases.',
              problemsItSolves: ['Unifying security data from multiple sources', 'Providing integrated threat detection', 'Leveraging Elasticsearch scalability for security'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Security events dashboard', 'Threat detection rules', 'Endpoint protection', 'Investigation tools'],
              strengths: ['Scalable through Elasticsearch', 'Unified SIEM and endpoint security', 'Extensive ecosystem integration'],
              limitations: ['Can be resource-intensive', 'Requires understanding of Elastic Stack architecture', 'Pre-built rules may need tuning'],
              professionalUse: 'SOC monitoring, threat detection, incident investigation, endpoint protection, compliance monitoring.',
              comparisonWithSimilar: 'Wazuh, QRadar, and Splunk provide similar SIEM capabilities. Elastic Security offers a unified approach built on the Elastic Stack.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Access Elastic Security interface',
                  description: 'Launch Elastic Security (typically via http://localhost:5601) and log in to the interface.',
                  purpose: 'Learn to access the Elastic Security interface.',
                },
                {
                  step: 2,
                  title: 'Explore the dashboard',
                  description: 'Navigate the interface to explore security events, alerts, and the main dashboard sections.',
                  purpose: 'Learn to navigate the Elastic Security dashboard.',
                },
              ],
              expectedObservations: [
                'The Elastic Security interface loads successfully.',
                'The dashboard provides access to security events and alerts.',
              ],
            },
            independentPractice: {
              task: 'Access the Elastic Security interface at localhost:5601, log in, and explore the main dashboard sections to identify where security events and alerts are displayed.',
              hints: [
                'Use default credentials if setting up locally.',
                'Navigate the left sidebar to explore different sections.',
              ],
            },
            verification: {
              criteria: [
                'You can access the Elastic Security interface.',
                'You can navigate the dashboard and identify key sections.',
              ],
              howToCheck: 'Launch Elastic Security, log in, and explore the interface to verify correct access.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to configure data streams; Elastic Security requires data ingestion to function.',
                whyItOccurs: 'Without configured data sources, the dashboard will be empty and no threats will be detected.',
                howToAvoid: 'Set up data streams or integrations before relying on Elastic Security for threat detection.',
              },
              {
                mistake: 'Overlooking the difference between Elastic Security and Kibana; Elastic Security provides pre-built security features.',
                whyItOccurs: 'Kibana is a general-purpose analytics interface; Elastic Security includes security-specific features.',
                howToAvoid: 'Remember that Elastic Security is a specialized layer on top of the Elastic Stack.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is Elastic Security and how is it related to the Elastic Stack?',
                'What are the main components of the Elastic Security interface?',
                'What are the strengths of using Elastic Security for threat detection?',
              ],
              answers: [
                'Elastic Security is part of the Elastic Stack, providing integrated SIEM and endpoint security capabilities.',
                'The interface provides security events dashboard, threat detection rules, endpoint protection, and investigation tools.',
                'Strengths include scalability, unified SIEM and endpoint security, and extensive ecosystem integration.',
              ],
            },
            notesPrompt: 'Document the Elastic Security interface layout, the relationship to the Elastic Stack, and any initial configuration steps performed. Note any differences from other SIEM tools you have used.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-03-03-02',
            title: 'Log Ingestion and Data Streams',
            moduleId: 'module-03-03-01',
            toolId: 'tool-03-03',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Configure data streams for log ingestion into Elastic Security.',
              'Understand how logs are collected, indexed, and made available for threat detection.',
              'Verify that log data is appearing in the Elastic Security dashboard.',
            ],
            theory: 'Log ingestion is the foundation of any SIEM system. Elastic Security collects logs from various sources through data streams, which define how data is ingested, parsed, and made available for analysis. Understanding data stream configuration is essential for ensuring that security-relevant logs are captured and can be used for threat detection.',
            toolOverview: {
              whatItIs: 'Data stream configuration for log ingestion in Elastic Security.',
              whyItExists: 'Ensures that security-relevant log data is collected and made available for threat detection and analysis. Without proper ingestion, Elastic Security cannot identify threats.',
              problemsItSolves: ['Collecting logs from diverse sources', 'Parsing and structuring log data', 'Making logs available for querying and alerting'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Data stream configuration', 'Log parsing', 'Ingestion pipeline management'],
              strengths: ['Flexible data collection from multiple sources', 'Built-in parsing for common log formats', 'Integration with Filebeat and other agents'],
              limitations: ['Configuration can be complex for diverse environments', 'Parsing may require custom grok patterns for non-standard formats', 'Ingestion pipeline delays may affect real-time detection'],
              professionalUse: 'Log collection, data integration, ensuring security-relevant data is available for analysis, compliance logging.',
              comparisonWithSimilar: 'Filebeat, Logstash, and fluent-bit provide similar log ingestion capabilities. Elastic Security integrates these capabilities with pre-built threat detection.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Configure a data stream',
                  description: 'Use the Elastic Security setup guide to configure a data stream for sample logs, such as Apache access logs or Windows event logs.',
                  purpose: 'Learn to configure a data stream.',
                },
                {
                  step: 2,
                  title: 'Verify log ingestion',
                  description: 'Check the Elastic Security dashboard to confirm that logs are appearing and are parseable.',
                  purpose: 'Learn to verify log ingestion.',
                },
              ],
              expectedObservations: [
                'The data stream is configured and logs are being collected.',
                'The dashboard shows parsed log entries from the configured source.',
              ],
            },
            independentPractice: {
              task: 'Configure a data stream for a sample log source (e.g., Apache logs) and verify that entries appear in the Elastic Security dashboard.',
              hints: [
                'Use Filebeat or the Elastic Agent to ship logs to Elasticsearch.',
                'Refer to the Elastic documentation for grok pattern configuration if logs are not parsing correctly.',
              ],
            },
            verification: {
              criteria: [
                'You can configure a data stream for log ingestion.',
                'You can verify that logs are appearing in the Elastic Security dashboard.',
              ],
              howToCheck: 'Configure the data stream, ingest sample logs, and verify they appear in the dashboard.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to configure the ingestion pipeline; logs may not be parsed correctly.',
                whyItOccurs: 'Without proper pipeline configuration, logs may appear as unstructured text and not be searchable.',
                howToAvoid: 'Use built-in parsing rules or configure grok patterns to structure log data.',
              },
              {
                mistake: 'Misconfiguring the data stream path; logs may be ingested into the wrong index.',
                whyItOccurs: 'Incorrect path configuration can result in logs being stored where they are not accessible for security analysis.',
                howToAvoid: 'Double-check the data stream path and index pattern configuration.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is a data stream in Elastic Security?',
                'How does log ingestion work in the Elastic Stack?',
                'What are common challenges in log ingestion configuration?',
              ],
              answers: [
                'A data stream defines how log data is ingested, parsed, and indexed in the Elastic Stack.',
                'Logs are collected by agents (e.g., Filebeat) and processed through an ingestion pipeline before being stored in Elasticsearch.',
                'Challenges include configuring grok patterns for parsing, managing multiple data sources, and ensuring data is delivered in a timely manner.',
              ],
            },
            notesPrompt: 'Document the data stream configuration, the log sources configured, and any parsing issues encountered. Note the grok patterns used and any custom configurations.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-03-03-03',
            title: 'Threat Detection Rules',
            moduleId: 'module-03-03-01',
            toolId: 'tool-03-03',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Create and manage threat detection rules in Elastic Security.',
              'Understand rule logic and condition building for detecting security events.',
              'Test rules against sample data to verify they trigger as expected.',
            ],
            theory: 'Threat detection rules in Elastic Security define the conditions under which events are flagged as potential threats. Rules are built using a query language (typically KQL - Kibana Query Language) and can include conditions such as field values, time windows, and correlation logic. Understanding rule logic is essential for effective threat detection and reducing false positives.',
            toolOverview: {
              whatItIs: 'Threat detection rule creation and management in Elastic Security.',
              whyItExists: 'Allows security analysts to define custom detection logic for identifying security incidents. Essential for tailoring threat detection to specific organizational needs.',
              problemsItSolves: ['Creating custom detection logic', 'Correlating events across fields and time windows', 'Reducing false positives through rule tuning'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Rule condition building', 'KQL query language', 'Alert severity assignment', 'Rule scheduling'],
              strengths: ['Flexible rule construction using KQL', 'Integration with existing Elasticsearch queries', 'Severity scoring for prioritization'],
              limitations: ['Rule performance may degrade with complex KQL queries', 'False positives may require iterative tuning', 'Complex multi-step detection logic may be difficult to express'],
              professionalUse: 'Custom threat detection, rule tuning, correlation of multi-event patterns, prioritization of alerts.',
              comparisonWithSimilar: 'Splunk SOAR, QRadar, and Wazuh provide similar rule-based detection capabilities. Elastic Security offers rule creation using KQL within the Elastic Stack.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create a basic detection rule',
                  description: 'Use the Elastic Security rule creation interface to create a rule that triggers when a specific event ID or field value is detected.',
                  purpose: 'Learn to create a detection rule.',
                },
                {
                  step: 2,
                  title: 'Test the rule against sample data',
                  description: 'Run the rule against a sample dataset to verify it triggers correctly and review the generated alert.',
                  purpose: 'Learn to test a detection rule.',
                },
              ],
              expectedObservations: [
                'The rule is created and appears in the rule management interface.',
                'Running the rule against sample data generates an alert when the condition is met.',
              ],
            },
            independentPractice: {
              task: 'Create a detection rule that triggers when a failed login event (event ID 4625) is detected, and test it against sample data to verify the alert is generated.',
              hints: [
                'Use KQL to construct the rule condition, e.g., `event.type: login AND event.outcome: failure`.',
                'Use the rule testing feature to run the rule against a selected time range.',
              ],
            },
            verification: {
              criteria: [
                'You can create a detection rule using the rule creation interface.',
                'You can test the rule against sample data and verify the alert is generated.',
              ],
              howToCheck: 'Create a basic rule, run it against sample data, and verify the alert is generated.',
            },
            commonMistakes: [
              {
                mistake: 'Creating rules with overly broad conditions; may produce excessive false positives.',
                whyItOccurs: 'Broad conditions can match legitimate events, overwhelming analysts with alerts.',
                howToAvoid: 'Start with specific conditions and gradually broaden only if needed, tuning based on observed activity.',
              },
              {
                mistake: 'Failing to test rules against representative sample data before deploying to production.',
                whyItOccurs: 'Rules may not trigger as expected in production due to differences in data format or volume.',
                howToAvoid: 'Always test rules against sample data that mimics production environments.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you create a threat detection rule in Elastic Security?',
                'What is KQL and how is it used in rule creation?',
                'Why is rule tuning important?',
              ],
              answers: [
                'Rules are created using the rule creation interface with KQL conditions.',
                'KQL (Kibana Query Language) is used to construct search-based conditions for rules.',
                'Tuning is necessary to reduce false positives and ensure rules reliably detect real threats.',
              ],
            },
            notesPrompt: 'Document the rule creation process, the KQL conditions used, and the test results. Note any tuning adjustments made to reduce false positives.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-03-04',
            title: 'Endpoint Security Configuration',
            moduleId: 'module-03-03-01',
            toolId: 'tool-03-03',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Configure endpoint security policies in Elastic Security.',
              'Understand how endpoint protection works and how to deploy agents.',
              'Verify endpoint status and health from the Elastic Security dashboard.',
            ],
            theory: 'Elastic Security provides endpoint protection capabilities that include threat detection on endpoints, behavioral analysis, and automated response. Endpoint agents are deployed to collect security events from Windows, macOS, and Linux systems. Configuring endpoint policies ensures that agents are properly deployed and that security monitoring is active across all endpoints.',
            toolOverview: {
              whatItIs: 'Endpoint security policy configuration in Elastic Security.',
              whyItExists: 'Provides threat detection and protection on endpoints, extending SIEM capabilities to individual systems. Essential for comprehensive security monitoring.',
              problemsItSolves: ['Endpoint visibility', 'Threat detection on individual systems', 'Coordinated response across endpoints'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Agent deployment', 'Policy configuration', 'Behavioral analysis', 'Automated response'],
              strengths: ['Cross-platform support (Windows, macOS, Linux)', 'Integration with SIEM data', 'Automated investigation and response'],
              limitations: ['Agent deployment may require administrative privileges', 'Behavioral analysis may produce false positives on some systems', 'Performance impact on endpoints should be monitored'],
              professionalUse: 'Endpoint protection, threat detection on systems, coordinated incident response, asset inventory.',
              comparisonWithSimilar: 'CrowdStrike, SentinelOne, and Wazuh provide similar endpoint security capabilities. Elastic Security offers a unified approach with SIEM integration.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Deploy an endpoint agent',
                  description: 'Use the Elastic Security interface to deploy an agent to a test system, following the provided setup instructions.',
                  purpose: 'Learn to deploy an endpoint agent.',
                },
                {
                  step: 2,
                  title: 'Verify endpoint status',
                  description: 'Check the Elastic Security dashboard to confirm the endpoint is connected and reporting security events.',
                  purpose: 'Learn to verify endpoint status.',
                },
              ],
              expectedObservations: [
                'The endpoint agent is deployed and appears in the Elastic Security interface.',
                'The dashboard shows the endpoint as connected and reporting events.',
              ],
            },
            independentPractice: {
              task: 'Deploy an endpoint agent to a test system and verify that it appears connected in the Elastic Security dashboard.',
              hints: [
                'Use the provided deployment script or follow the Elastic Agent installation guide.',
                'Check the dashboard under "Endpoints" or "Agent Status" to verify connection.',
              ],
            },
            verification: {
              criteria: [
                'You can deploy an endpoint agent.',
                'You can verify the endpoint status from the dashboard.',
              ],
              howToCheck: 'Deploy the agent and check the dashboard to confirm the endpoint is connected and reporting.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to verify agent connectivity after deployment; the agent may not report to Elastic Security.',
                whyItOccurs: 'Network connectivity issues, firewall rules, or incorrect deployment can prevent the agent from reporting.',
                howToAvoid: 'Always verify agent connectivity by checking the dashboard and agent logs after deployment.',
              },
              {
                mistake: 'Overlooking the need for endpoint policy configuration; without policies, the agent may not perform threat detection.',
                whyItOccurs: 'Agents need policies to define what events to collect and how to detect threats.',
                howToAvoid: 'Configure endpoint policies after deploying agents to enable threat detection.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you deploy an endpoint agent in Elastic Security?',
                'What is required to configure endpoint threat detection?',
                'How do you verify endpoint connectivity?',
              ],
              answers: [
                'Agents are deployed via the Elastic Security interface using the Elastic Agent installation package.',
                'Endpoint policies define what events to collect and how to detect threats; these must be configured after agent deployment.',
                'Check the dashboard under "Endpoints" or "Agent Status" to verify the agent is connected and reporting events.',
              ],
            },
            notesPrompt: 'Document the agent deployment process, the endpoint policies configured, and any connectivity issues encountered. Note the operating systems covered and any performance observations.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-03-05',
            title: 'KQL Queries for Security Analysis',
            moduleId: 'module-03-03-01',
            toolId: 'tool-03-03',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Construct KQL queries for security analysis in Elastic Security.',
              'Use KQL to filter, filter, and analyze security events.',
              'Build complex queries for threat hunting and investigation.',
            ],
            theory: 'KQL (Kibana Query Language) is the primary query language for searching and analyzing data in the Elastic Stack. It provides a familiar syntax for filtering, aggregating, and transforming search results. Mastering KQL is essential for security analysts to efficiently investigate incidents, identify patterns, and hunt for threats across large datasets.',
            toolOverview: {
              whatItIs: 'KQL query construction for security analysis.',
              whyItExists: 'Provides a powerful and flexible query language for searching Elasticsearch data. Essential for security investigation and threat hunting.',
              problemsItSolves: ['Filtering large datasets of security events', 'Analyzing event patterns over time', 'Supporting threat hunting and investigation workflows'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Field filtering', 'Wildcard and fuzzy matching', 'Aggregations and stats', 'Time-based filtering'],
              strengths: ['Familiar syntax for those used with search tools', 'Powerful filtering and aggregation capabilities', 'Integration with Elasticsearch features'],
              limitations: ['May require knowledge of field names and data structures', 'Complex aggregations can be resource-intensive', 'Syntax differences from other query languages may require adjustment'],
              professionalUse: 'Security investigation, threat hunting, incident analysis, report generation.',
              comparisonWithSimilar: 'SPL (Splunk Search Language), SQL, and CyQuery provide similar capabilities. KQL offers a streamlined syntax integrated with the Elastic Stack.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Construct a basic KQL query',
                  description: 'Use the Elastic Security query bar to construct a KQL query that filters security events, such as `event.type: login` or `threat.label: malware`.',
                  purpose: 'Learn to construct a basic KQL query.',
                },
                {
                  step: 2,
                  title: 'Use aggregations to analyze event patterns',
                  description: 'Add aggregation terms to the KQL query to visualize event frequencies, such as counting events by source IP or user.',
                  purpose: 'Learn to use aggregations in KQL.',
                },
              ],
              expectedObservations: [
                'The KQL query returns filtered security events.',
                'The aggregation visualizes event patterns, such as counts by field.',
              ],
            },
            independentPractice: {
              task: 'Construct a KQL query to analyze authentication events over the last 24 hours, grouping by source IP to identify potential brute-force attempts.', hints: [
                'Use `event.type: authentication | count by src_ip | sort by count desc` to identify top source IPs.',
                'Use time range selectors to focus on the last 24 hours.',
              ],
            },
            verification: {
              criteria: [
                'You can construct a basic KQL query to filter security events.',
                'You can use aggregations to analyze event patterns.',
              ],
              howToCheck: 'Construct a KQL query with filtering and aggregation, and verify the results display correctly.',
            },
            commonMistakes: [
              {
                mistake: 'Using incorrect field names; KQL is case-sensitive and relies on exact field mapping.',
                whyItOccurs: 'Fields must match the indexed data structure; using wrong field names returns no results.',
                howToAvoid: 'Use the field explorer in Elastic Security to verify available field names.',
              },
              {
                mistake: 'Overlooking the need for proper time filters; queries may return excessive data.',
                whyItOccurs: 'Without time filters, KQL queries may scan large datasets, impacting performance.',
                howToAvoid: 'Always include a time range filter (e.g., `| last 24 hours`) in KQL queries.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is KQL and how does it differ from SPL or SQL?',
                'How do you filter security events using KQL?',
                'What are common aggregation techniques in KQL?',
              ],
              answers: [
                'KQL (Kibana Query Language) provides a SQL-like syntax for searching Elasticsearch data, with flexible filtering and aggregation capabilities.',
                'Field filtering, wildcard matching, and time-based filtering are used to narrow down security events.',
                'Aggregations such as count, avg, and stats can be used to analyze event patterns and frequencies.',
              ],
            },
            notesPrompt: 'Document KQL queries used for security analysis, including filtering conditions and aggregation results. Note any field name discoveries and performance considerations.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-03-06',
            title: 'Alerting and Notification',
            moduleId: 'module-03-03-01',
            toolId: 'tool-03-03',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Configure alerting and notification rules in Elastic Security.',
              'Understand how alerts are generated and delivered to stakeholders.',
              'Test alert delivery to verify notifications are received.',
            ],
            theory: 'Alerting in Elastic Security defines how and when alerts are generated and delivered to stakeholders. Alerts can be configured based on detection rules and can be delivered via email, Slack, or other integration channels. Configuring alerting ensures that the right people are notified when potential threats are detected, enabling timely response.',
            toolOverview: {
              whatItIs: 'Alert configuration and notification management in Elastic Security.',
              whyItExists: 'Ensures that security alerts are delivered to the right stakeholders in a timely manner. Essential for incident response and maintaining situational awareness.',
              problemsItSolves: ['Delayed alert delivery', 'Lack of notifications for critical threats', 'Inconsistent alert delivery'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Alert rule configuration', 'Notification channels (email, Slack, etc.)', 'Alert severity and routing', 'Alert testing'],
              strengths: ['Configurable notification channels', 'Severity-based routing', 'Alert testing capabilities'],
              limitations: ['Notification delivery may be affected by network or integration issues', 'Alert fatigue may result from poorly tuned thresholds', 'Some integration channels may require additional setup'],
              professionalUse: 'Incident response, stakeholder notification, maintaining situational awareness, alert lifecycle management.',
              comparisonWithSimilar: 'Splunk SOAR, QRadar, and Wazuh provide similar alerting capabilities. Elastic Security offers integration with multiple notification channels within the Elastic Stack.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Configure an alert notification',
                  description: 'Use the Elastic Security alert configuration interface to set up an alert notification via email for a specific detection rule.',
                  purpose: 'Learn to configure alert notifications.',
                },
                {
                  step: 2,
                  title: 'Test alert delivery',
                  description: 'Trigger a test alert and verify that the notification is received at the configured email address.',
                  purpose: 'Learn to test alert delivery.',
                },
              ],
              expectedObservations: [
                'The alert notification is configured with the desired email address and rule conditions.',
                'A test alert is triggered and the notification is received at the configured address.',
              ],
            },
            independentPractice: {
              task: 'Configure an alert notification for a detection rule to send an email when a high-severity alert is generated, and test the alert delivery.',
              hints: [
                'Use the alert configuration menu to specify the email address and select the detection rule.',
                'Use the "Test alert" feature to send a test notification.',
              ],
            },
            verification: {
              criteria: [
                'You can configure an alert notification rule.',
                'You can test alert delivery and verify the notification is received.',
              ],
              howToCheck: 'Configure the alert, trigger a test, and verify the email notification is received.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to verify alert delivery; notifications may be silently dropped.',
                whyItOccurs: 'Email servers, firewalls, or integration misconfigurations can prevent alerts from being delivered.',
                howToAvoid: 'Always use the test alert feature after configuring notifications, and verify delivery.',
              },
              {
                mistake: 'Setting alert thresholds too low, causing alert fatigue.',
                whyItOccurs: 'Alerts trigger too frequently, overwhelming analysts and potentially causing critical alerts to be ignored.',
                howToAvoid: 'Start with conservative thresholds and tune based on observed activity and severity levels.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you configure alert notifications in Elastic Security?',
                'What notification channels are available?',
                'Why is alert tuning important?',
              ],
              answers: [
                'Alert notifications are configured via the alert rule settings, with options for email, Slack, and other integration channels.',
                'Available channels include email, Slack, and other configured webhook integrations.',
                'Tuning prevents alert fatigue by ensuring alerts are triggered at appropriate severity levels.',
              ],
            },
            notesPrompt: 'Document the alert configuration, the notification channels selected, and the test results. Note any delivery issues and the tuning adjustments made to thresholds.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-03-07',
            title: 'Investigation and Response Workflows',
            moduleId: 'module-03-03-01',
            toolId: 'tool-03-03',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Conduct investigations using Elastic Security investigation tools.',
              ' correlate events across time and sources to build a complete incident timeline.',
              'Use investigation findings to guide remediation actions.',
            ],
            theory: 'Elastic Security provides investigation tools that enable analysts to correlate events across time, sources, and rule types. By building a timeline of events, analysts can understand the scope and impact of an incident, identify the root cause, and guide remediation actions. Investigation workflows typically involve querying, filtering, and visualizing events to build a complete picture of the security incident.',
            toolOverview: {
              whatItIs: 'Investigation and correlation workflows in Elastic Security.',
              whyItExists: 'Provides the tools necessary for analysts to build complete incident timelines and understand the scope of security incidents. Essential for effective incident response and root cause analysis.',
              problemsItSolves: ['Building incident timelines', 'Correlating events across multiple sources', 'Identifying root causes of incidents'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Event correlation', 'Timeline visualization', 'Cross-source analysis', 'Integration with detection rules'],
              strengths: ['Powerful correlation across events and sources', 'Timeline visualization for incident understanding', 'Integration with rule-based detection'],
              limitations: ['Complex investigations may require significant query construction', 'Correlation accuracy depends on data quality and coverage', 'Investigation depth may be limited by available data'],
              professionalUse: 'Incident response, root cause analysis, threat hunting, compliance investigation.',
              comparisonWithSimilar: 'Splunk SOAR, QRadar, and Wazuh provide similar investigation capabilities. Elastic Security offers investigation tools integrated within the Elastic Stack.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Build an investigation timeline',
                  description: 'Use the Elastic Security investigation interface to select a suspicious event and build a timeline of related events across time and sources.',
                  purpose: 'Learn to build an investigation timeline.',
                },
                {
                  step: 2,
                  title: 'Correlate events across sources',
                  description: 'Use KQL and investigation tools to correlate events from different data sources (e.g., endpoint events with network logs) to identify the full scope of an incident.',
                  purpose: 'Learn to correlate events across sources.',
                },
              ],
              expectedObservations: [
                'The investigation timeline is built and displays a sequence of related events.',
                'Correlated events from different sources are identified, providing a complete picture of the incident.',
              ],
            },
            independentPractice: {
              task: 'Conduct an investigation of a sample alert, building a timeline and correlating events from at least two different data sources (e.g., endpoint and network logs).',
              hints: [
                'Start with the alert details and use the "Add to investigation" feature to include related events.',
                'Use KQL to correlate events across sources, e.g., matching source IPs or usernames across different event types.',
              ],
            },
            verification: {
              criteria: [
                'You can build an investigation timeline for a sample alert.',
                'You can correlate events across at least two different data sources.',
              ],
              howToCheck: 'Conduct an investigation of a sample alert, build the timeline, and verify that correlated events are identified.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to correlate events across sufficient sources; the investigation may be incomplete.',
                whyItOccurs: 'Focusing on a single data source may miss critical context from other systems.',
                howToAvoid: 'Always consider correlating events across multiple sources, such as endpoints, networks, and applications.',
              },
              {
                mistake: 'Overlooking the need to document investigation findings; thorough documentation is essential for remediation and reporting.',
                whyItOccurs: 'Investigation results may be lost if not documented, leading to repeated efforts or incomplete remediation.',
                howToAvoid: 'Document the timeline, correlated events, and recommended remediation actions throughout the investigation process.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you build an investigation timeline in Elastic Security?',
                'What tools are available for correlating events across sources?',
                'Why is documentation important in incident investigation?',
              ],
              answers: [
                'The investigation interface provides timeline visualization and tools for adding and correlating events.',
                'KQL and the investigation interface enable cross-source event correlation.',
                'Documentation ensures that remediation actions are clear and that future investigations can build on prior findings.',
              ],
            },
            notesPrompt: 'Document the investigation timeline, the correlated events identified, and the recommended remediation actions. Note any challenges encountered and lessons learned about cross-source correlation.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
          {
            id: 'lesson-03-03-08',
            title: 'Reporting and Compliance',
            moduleId: 'module-03-03-01',
            toolId: 'tool-03-03',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Generate security reports from Elastic Security data.',
              'Understand how to configure reports for compliance requirements.',
              'Export reports in various formats for stakeholders and auditors.',
            ],
            theory: 'Elastic Security provides reporting capabilities that enable analysts to generate security reports based on detected events, rule alerts, and investigation findings. Reports can be configured to meet compliance requirements (e.g., PCI-DSS, HIPAA, GDPR) and can be exported in various formats (HTML, PDF, JSON) for stakeholders and auditors. Understanding report configuration is essential for maintaining compliance and communicating security posture to leadership.',
            toolOverview: {
              whatItIs: 'Reporting and compliance configuration in Elastic Security.',
              whyItExists: 'Provides the ability to generate and export security reports for compliance and stakeholder communication. Essential for maintaining regulatory compliance and demonstrating security posture.',
              problemsItSolves: ['Generating compliance reports', 'Communicating security posture to leadership', 'Maintaining audit trails'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Report templates', 'Compliance frameworks', 'Export formats (HTML, PDF, JSON)', 'Scheduled reporting'],
              strengths: ['Pre-built compliance report templates', 'Flexible export formats', 'Scheduled reporting for ongoing monitoring'],
              limitations: ['Report customization may require template editing', 'Export formats may lose some interactive features', 'Compliance coverage may not include all specific regulatory requirements'],
              professionalUse: 'Compliance reporting, stakeholder communication, audit preparation, security posture demonstration.',
              comparisonWithSimilar: 'Solutions like Drata, Vanta, and Audited provide compliance reporting. Elastic Security offers reporting built natively within the Elastic Stack.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Generate a compliance report',
                  description: 'Use the Elastic Security reporting interface to generate a report based on a compliance framework template (e.g., PCI-DSS or HIPAA).',
                  purpose: 'Learn to generate a compliance report.',
                },
                {
                  step: 2,
                  title: 'Export the report in a desired format',
                  description: 'Select the desired export format (HTML, PDF, or JSON) and save the report for distribution to stakeholders.',
                  purpose: 'Learn to export reports.',
                },
              ],
              expectedObservations: [
                'The compliance report is generated with the selected template coverage.',
                'The report can be exported in the chosen format and saved for distribution.',
              ],
            },
            independentPractice: {
              task: 'Generate a security report using a compliance template and export it in HTML format for review by stakeholders.',
              hints: [
                'Use the reporting template gallery to select a framework relevant to your organization.',
                'Choose the export format that best suits your audience (HTML for web viewing, PDF for printing, JSON for further analysis).',
              ],
            },
            verification: {
              criteria: [
                'You can generate a compliance report using a template.',
                'You can export the report in a desired format.',
              ],
              howToCheck: 'Generate a report using a template and verify the export format is correct.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to select the appropriate compliance template; reports may not cover required regulatory areas.',
                whyItOccurs: 'Different templates cover different frameworks; selecting the wrong one may result in missing critical compliance areas.',
                howToAvoid: 'Review the available templates and select one that matches your organization\'s compliance requirements.',
              },
              {
                mistake: 'Failing to review the exported report for accuracy before distribution.',
                whyItOccurs: 'Report generation may include errors or incomplete data if not validated.',
                howToAvoid: 'Always review the generated report for accuracy and completeness before sharing with stakeholders or auditors.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you generate a compliance report in Elastic Security?',
                'What export formats are available for reports?',
                'Why is it important to review reports before distribution?',
              ],
              answers: [
                'Reports are generated using pre-built templates for frameworks like PCI-DSS, HIPAA, and GDPR.',
                'Reports can be exported in HTML, PDF, and JSON formats.',
                'Reviewing ensures that the report accurately reflects the organization\'s security posture and compliance status.',
              ],
            },
            notesPrompt: 'Document the report template selected, the compliance framework covered, the export format chosen, and any observations about the report content. Note any adjustments made for specific stakeholder needs.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
        ],
      },
    ],
    order: 3,
  },
  {
    id: 'tool-03-04',
    name: 'Microsoft Sentinel',
    description: 'Cloud-native SIEM and SOAR platform on Azure. Security monitoring, threat detection, and automated response in the cloud.',
    domainId: 'domain-03',
    category: 'SIEM',
    color: '#a855f7',
    difficulty: 'Advanced',
    estimatedSessions: 7,
    modules: [
      {
        id: 'module-03-04-01',
        title: 'Microsoft Sentinel Fundamentals',
        description: 'Introduction to Microsoft Sentinel and basic setup.',
        lessons: [
          {
            id: 'lesson-03-04-01',
            title: 'Microsoft Sentinel Fundamentals',
            moduleId: 'module-03-04-01',
            toolId: 'tool-03-04',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Familiarize yourself with the Microsoft Sentinel interface.',
              'Understand the relationship between Sentinel, Azure, and Log Analytics.',
              'Perform basic setup and configuration of Microsoft Sentinel.',
            ],
            theory: 'Microsoft Sentinel is a cloud-native SIEM and SOAR platform built on Azure. It provides security monitoring, threat detection, and automated response capabilities integrated with the Azure ecosystem. Sentinel leverages Log Analytics for data query and analysis, and provides a unified interface for security operations. Understanding the interface and its relationship to Azure is essential for effective use.',
            toolOverview: {
              whatItIs: 'Microsoft Sentinel is a cloud-native SIEM and SOAR platform built on Azure.',
              whyItExists: 'Provides a scalable, integrated security monitoring platform leveraging the Azure cloud. Essential for organizations using Azure seeking a native cloud-native SIEM solution.',
              problemsItSolves: ['Unifying security data in the cloud', 'Providing scalable threat detection', 'Integrating with Azure services for automated response'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Log Analytics workspace', 'Detection rules', 'SOAR playbooks', 'Dashboards and workbooks'],
              strengths: ['Native Azure integration', 'Scalable cloud architecture', 'Extensive connector library', 'Built-in SOAR capabilities'],
              limitations: ['Cost can increase with data volume and retention', 'Requires Azure subscription and expertise', 'Complexity in configuring advanced SOAR playbooks'],
              professionalUse: 'SOC monitoring, threat detection, incident response, SOAR automation, compliance monitoring.',
              comparisonWithSimilar: 'Elastic Security, SentinelOne, and Wazuh provide similar SIEM capabilities. Microsoft Sentinel offers a cloud-native approach with deep Azure integration.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Access Microsoft Sentinel portal',
                  description: 'Navigate to the Microsoft Sentinel portal (portal.azure.com) and select your workspace.',
                  purpose: 'Learn to access the Sentinel portal.',
                },
                {
                  step: 2,
                  title: 'Explore the workspace',
                  description: 'Navigate the Sentinel interface to explore available data connectors, detection rules, and dashboards.',
                  purpose: 'Learn to explore the Sentinel workspace.',
                },
              ],
              expectedObservations: [
                'The Sentinel portal loads successfully in the Azure portal.',
                'The workspace provides access to data connectors, detection rules, and dashboards.',
              ],
            },
            independentPractice: {
              task: 'Access the Microsoft Sentinel portal in Azure, navigate to your workspace, and explore the available sections to identify where data connectors and detection rules are configured.',
              hints: [
                'Use the Azure portal navigation to find Microsoft Sentinel.',
                'Explore the left sidebar to find Data connectors, Rules, and Workbooks.',
              ],
            },
            verification: {
              criteria: [
                'You can access the Microsoft Sentinel portal.',
                'You can navigate the workspace and identify key sections.',
              ],
              howToCheck: 'Launch the Azure portal, navigate to Microsoft Sentinel, and explore the workspace layout.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to configure a Log Analytics workspace; Sentinel requires a workspace to function.',
                whyItOccurs: 'Without a Log Analytics workspace, Sentinel cannot ingest or analyze data.',
                howToAvoid: 'Always create or select a Log Analytics workspace before configuring Sentinel.',
              },
              {
                mistake: 'Overlooking the difference between Sentinel and Azure Security Center; Sentinel is a dedicated SIEM/SOAR platform.',
                whyItOccurs: 'Both are Microsoft security solutions, but Sentinel focuses on SIEM/SOAR while Security Center provides asset security management.',
                howToAvoid: 'Remember that Sentinel is specifically for security monitoring, detection, and response.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is Microsoft Sentinel and how is it related to Azure?',
                'What are the main components of the Sentinel interface?',
                'What are the strengths of using Sentinel for threat detection?',
              ],
              answers: [
                'Microsoft Sentinel is a cloud-native SIEM and SOAR platform built on Azure.',
                'The interface provides access to data connectors, detection rules, dashboards, and SOAR playbooks.',
                'Strengths include native Azure integration, scalability, extensive connector library, and built-in SOAR capabilities.',
              ],
            },
            notesPrompt: 'Document the Sentinel workspace setup, the relationship to Azure, and any initial configuration steps performed. Note any differences from other SIEM tools you have used.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-03-04-02',
            title: 'Data Connectors and Integration',
            moduleId: 'module-03-04-01',
            toolId: 'tool-03-04',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Configure data connectors to ingest security data into Microsoft Sentinel.',
              'Understand how to connect various data sources (AWS, Office 365, etc.) to Sentinel.',
              'Verify that data is appearing in the Log Analytics workspace.',
            ],
            theory: 'Data connectors are the foundation of Microsoft Sentinel\'s data ingestion process. They enable the connection of various security data sources, such as AWS, Office 365, Active Directory, and third-party solutions, to the Sentinel workspace. Configuring connectors ensures that security-relevant data is collected and made available for detection and analysis.',
            toolOverview: {
              whatItIs: 'Data connector configuration in Microsoft Sentinel.',
              whyItExists: 'Ensures that security data from diverse sources is collected and made available in the Log Analytics workspace. Without connectors, Sentinel has limited visibility into the environment.',
              problemsItSolves: ['Ingesting security data from cloud services', 'Integrating on-premises data', 'Providing unified data collection for detection'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Connector gallery', 'Easiest connector setup', 'API-based integration', 'Custom log ingestion'],
              strengths: ['Wide range of pre-built connectors', 'Simplified setup process', 'Integration with Azure services'],
              limitations: ['Some connectors may require additional configuration for specific environments', 'Data ingestion costs may vary based on volume and retention', 'Some third-party connectors may require custom setup'],
              professionalUse: 'Data collection, ensuring security-relevant data is available for analysis, integrating diverse security sources.',
              comparisonWithSimilar: 'Filebeat, Logstash, and fluent-bit provide similar log ingestion capabilities. Sentinel offers a cloud-native connector gallery with pre-built integrations.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Add a data connector',
                  description: 'Use the Sentinel connector gallery to add a sample connector, such as Office 365 or Azure AD.',
                  purpose: 'Learn to add a data connector.',
                },
                {
                  step: 2,
                  title: 'Verify data ingestion',
                  description: 'Check the Log Analytics workspace to confirm that data from the connector is appearing and is queryable.',
                  purpose: 'Learn to verify data ingestion.',
                },
              ],
              expectedObservations: [
                'The data connector is configured and appears in the Sentinel interface.',
                'Log Analytics data shows entries from the connected source.',
              ],
            },
            independentPractice: {
              task: 'Add a data connector for a sample source (e.g., Office 365) and verify that data appears in the Log Analytics workspace.',
              hints: [
                'Use the "Data connectors" menu in Sentinel to browse available connectors.',
                'Follow the step-by-step setup guide for the selected connector.',
              ],
            },
            verification: {
              criteria: [
                'You can configure a data connector in Microsoft Sentinel.',
                'You can verify that data is appearing in the Log Analytics workspace.',
              ],
              howToCheck: 'Configure a connector and check the Log Analytics workspace to confirm data ingestion.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to verify connector status; data may not be ingesting properly.',
                whyItOccurs: 'Connectors may be misconfigured or network issues may prevent data delivery.',
                howToAvoid: 'Always verify connector status and test data ingestion after configuration.',
              },
              {
                mistake: 'Overlooking data retention and cost implications; high-volume connectors can increase expenses.',
                whyItOccurs: 'Sentinel pricing is based on data volume and retention period, so high-volume connectors may lead to unexpected costs.',
                howToAvoid: 'Review data retention settings and adjust based on organizational needs and budget.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of data connectors in Microsoft Sentinel?',
                'What types of data sources can be connected via connectors?',
                'What are cost considerations when configuring connectors?',
              ],
              answers: [
                'Data connectors enable the ingestion of security data from various sources into the Log Analytics workspace.',
                'Connectors are available for cloud services (AWS, Office 365, Azure AD), on-premises solutions, and custom log sources.',
                'Sentinel pricing is based on data volume and retention; high-volume connectors may increase costs.',
              ],
            },
            notesPrompt: 'Document the data connectors configured, the sources connected, and any configuration challenges encountered. Note the data retention settings and any cost considerations.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-03-04-03',
            title: 'Hunting Queries (KQL)',
            moduleId: 'module-03-04-01',
            toolId: 'tool-03-04',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Construct KQL queries for threat hunting in Microsoft Sentinel.',
              'Use KQL to filter, analyze, and visualize security events.',
              'Build complex hunting queries for proactive threat identification.',
            ],
            theory: 'KQL (Kibana Query Language) is the primary query language for searching and analyzing data in Microsoft Sentinel\'s Log Analytics workspace. It provides a familiar syntax for filtering, aggregating, and transforming search results. Mastering KQL is essential for security analysts to efficiently hunt for threats, investigate incidents, and identify patterns across large datasets.',
            toolOverview: {
              whatItIs: 'KQL query construction for threat hunting in Sentinel.',
              whyItExists: 'Provides a powerful and flexible query language for searching Log Analytics data. Essential for threat hunting and investigation workflows.',
              problemsItSolves: ['Filtering large datasets of security events', 'Analyzing event patterns over time', 'Supporting proactive threat hunting workflows'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Field filtering', 'Wildcard and fuzzy matching', 'Aggregations and stats', 'Time-based filtering', 'Pipe operator chaining'],
              strengths: ['Familiar syntax for those used with search tools', 'Powerful filtering and aggregation capabilities', 'Integration with Log Analytics features'],
              limitations: ['May require knowledge of field names and data structures', 'Complex aggregations can be resource-intensive', 'Syntax differences from other query languages may require adjustment'],
              professionalUse: 'Threat hunting, incident analysis, investigation, report generation.',
              comparisonWithSimilar: 'SPL (Splunk Search Language), Elasticsearch SQL, and CyQuery provide similar capabilities. KQL offers a streamlined syntax integrated with the Azure Log Analytics workspace.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Construct a basic KQL query',
                  description: 'Use the Log Analytics query bar to construct a KQL query that filters security events, such as `Event | where EventType == "Login Failed"`',
                  purpose: 'Learn to construct a basic KQL query.',
                },
                {
                  step: 2,
                  title: 'Use aggregations to analyze event patterns',
                  description: 'Add aggregation terms to the KQL query to visualize event frequencies, such as counting events by user or source IP.',
                  purpose: 'Learn to use aggregations in KQL.',
                },
              ],
              expectedObservations: [
                'The KQL query returns filtered security events from the Log Analytics workspace.',
                'The aggregation visualizes event patterns, such as counts by field.',
              ],
            },
            independentPractice: {
              task: 'Construct a KQL query to analyze authentication events over the last 24 hours, grouping by user to identify potential brute-force attempts.', hints: [
                'Use `Event | where EventType == "Login Failed" | count by User | sort by Count desc` to identify top users.',
                'Use the time range selector to focus on the last 24 hours.',
              ],
            },
            verification: {
              criteria: [
                'You can construct a basic KQL query to filter security events.',
                'You can use aggregations to analyze event patterns.',
              ],
              howToCheck: 'Construct a KQL query with filtering and aggregation, and verify the results display correctly in Log Analytics.',
            },
            commonMistakes: [
              {
                mistake: 'Using incorrect field names; KQL is case-sensitive and relies on exact field mapping.',
                whyItOccurs: 'Fields must match the indexed data structure; using wrong field names returns no results.',
                howToAvoid: 'Use the field explorer in Log Analytics to verify available field names.',
              },
              {
                mistake: 'Overlooking the need for proper time filters; queries may return excessive data.',
                whyItOccurs: 'Without time filters, KQL queries may scan large datasets, impacting performance.',
                howToAvoid: 'Always include a time range filter (e.g., `| ago 24h`) in KQL queries.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is KQL and how does it differ from SPL or SQL?',
                'How do you filter security events using KQL in Sentinel?',
                'What are common aggregation techniques in KQL?',
              ],
              answers: [
                'KQL (Kibana Query Language) provides a SQL-like syntax for searching Log Analytics data, with flexible filtering and aggregation capabilities.',
                'Field filtering, wildcard matching, and time-based filtering are used to narrow down security events.',
                'Aggregations such as count, avg, and stats can be used to analyze event patterns and frequencies.',
              ],
            },
            notesPrompt: 'Document KQL queries used for threat hunting, including filtering conditions and aggregation results. Note any field name discoveries and performance considerations.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-04-04',
            title: 'Detection Rules and Analytics',
            moduleId: 'module-03-04-01',
            toolId: 'tool-03-04',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Create and manage detection rules in Microsoft Sentinel.',
              'Understand rule logic and the analytics gallery for common detection patterns.',
              'Test rules and verify they trigger alerts as expected.',
            ],
            theory: 'Detection rules in Microsoft Sentinel define the conditions under which events are flagged as potential threats. The analytics gallery provides pre-built rule templates for common detection patterns, such as brute-force attacks, privilege escalation, and data exfiltration. Understanding rule configuration and the analytics gallery is essential for effective threat detection and reducing false positives.',
            toolOverview: {
              whatItIs: 'Detection rule creation and management in Microsoft Sentinel.',
              whyItExists: 'Allows security analysts to define custom detection logic and leverage pre-built templates for common threat patterns. Essential for automated threat detection and response.',
              problemsItSolves: ['Creating custom detection logic', 'Leveraging pre-built analytics templates', 'Reducing false positives through rule tuning'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Analytics gallery', 'Custom rule creation', 'Alert severity assignment', 'Automated response integration'],
              strengths: ['Pre-built rule templates for common patterns', 'Integration with Azure Logic Apps for automated response', 'Severity scoring for prioritization'],
              limitations: ['Rule performance may degrade with complex conditions', 'False positives may require iterative tuning', 'Some specialized threats may not be covered by gallery templates'],
              professionalUse: 'Automated threat detection, rule tuning, correlation of multi-event patterns, prioritization of alerts.',
              comparisonWithSimilar: 'Elastic Security, Wazuh, and Splunk provide similar rule-based detection capabilities. Microsoft Sentinel offers rule creation using the analytics gallery within the Azure ecosystem.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create a detection rule from the analytics gallery',
                  description: 'Use the Sentinel analytics gallery to select a pre-built rule template, such as "Brute Force Detection," and configure the rule for your environment.',
                  purpose: 'Learn to create a detection rule from the gallery.',
                },
                {
                  step: 2,
                  title: 'Test the rule and verify alert generation',
                  description: 'Run the rule against sample data and verify that an alert is generated when the condition is met.',
                  purpose: 'Learn to test a detection rule.',
                },
              ],
              expectedObservations: [
                'The rule is created and appears in the rule management interface.',
                'Running the rule against sample data generates an alert when the condition is met.',
              ],
            },
            independentPractice: {
              task: 'Create a detection rule using the analytics gallery for a common pattern (e.g., "Impossible Travel") and configure the rule thresholds, then test it to verify alert generation.',
              hints: [
                'Use the analytics gallery to browse available rule templates.',
                'Configure the rule threshold and select the desired alert severity.',
              ],
            },
            verification: {
              criteria: [
                'You can create a detection rule using the analytics gallery.',
                'You can test the rule and verify alert generation.',
              ],
              howToCheck: 'Create a rule from the gallery, run it against sample data, and verify the alert is generated.',
            },
            commonMistakes: [
              {
                mistake: 'Creating rules with overly broad conditions; may produce excessive false positives.',
                whyItOccurs: 'Broad conditions can match legitimate events, overwhelming analysts with alerts.',
                howToAvoid: 'Start with specific conditions and gradually broaden only if needed, tuning based on observed activity.',
              },
              {
                mistake: 'Failing to tune rule thresholds; default thresholds may not match your environment\'s activity patterns.',
                whyItOccurs: 'Default thresholds in the gallery are generic and may not fit your specific environment.',
                howToAvoid: 'Review observed activity patterns and adjust thresholds accordingly.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you create a detection rule in Microsoft Sentinel?',
                'What is the analytics gallery and how does it help with rule creation?',
                'Why is rule tuning important?',
              ],
              answers: [
                'Detection rules can be created from the analytics gallery, which provides pre-built templates for common threat patterns.',
                'The analytics gallery offers templates for patterns like brute-force, privilege escalation, and data exfiltration.',
                'Tuning is necessary to reduce false positives and ensure rules reliably detect real threats in your environment.',
              ],
            },
            notesPrompt: 'Document the rule creation process, the analytics gallery template selected, the rule configuration, and the test results. Note any tuning adjustments made to reduce false positives.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-04-05',
            title: 'SOAR Playbooks',
            moduleId: 'module-03-04-01',
            toolId: 'tool-03-04',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Configure SOAR playbooks for automated incident response in Microsoft Sentinel.',
              'Understand how to automate common response actions using Logic Apps.',
              'Test playbooks to verify automated actions execute correctly.',
            ],
            theory: 'SOAR (Security Orchestration, Automation, and Response) playbooks in Microsoft Sentinel enable automated incident response actions using Azure Logic Apps. Playbooks can automate tasks such as alert enrichment, containment actions, and notification workflows. Automation reduces analyst workload and ensures consistent response to recurring incident types. Understanding playbook configuration and Logic Apps integration is essential for scaling SOC operations.',
            toolOverview: {
              whatItIs: 'SOAR playbook configuration in Microsoft Sentinel.',
              whyItExists: 'Extends Sentinel capabilities by automating repetitive tasks and enabling faster response to common incident types. Essential for scaling SOC operations.',
              problemsItSolves: ['Analyst workload overload', 'Slow response to recurring incidents', 'Inconsistent response to similar incidents'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Logic Apps integration', 'Playbook templates', 'Automated containment', 'Notification workflows'],
              strengths: ['Reduced analyst workload', 'Faster response times', 'Consistent incident handling'],
              limitations: ['Initial setup and configuration effort', 'Complexity of playbook development', 'Dependence on Logic Apps integration and APIs'],
              professionalUse: 'SOC scaling, automated response, incident orchestration, operational efficiency.',
              comparisonWithSimilar: 'Palo Alto Cortex XSOAR, Demisto (now Cortex XSOAR), and Wazuh provide similar SOAR capabilities. Microsoft Sentinel offers native SOAR with deep Azure integration.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create a simple SOAR playbook',
                  description: 'Use the Sentinel playbook editor to create a simple playbook that sends a notification to a Teams channel when a high-severity alert triggers.',
                  purpose: 'Learn to create a SOAR playbook.',
                },
                {
                  step: 2,
                  title: 'Test the playbook',
                  description: 'Trigger a test alert and verify that the playbook executes the automated actions correctly.',
                  purpose: 'Learn to test a SOAR playbook.',
                },
              ],
              expectedObservations: [
                'The playbook is created and appears in the playbook management interface.',
                'Triggering a test alert causes the playbook to execute and send the notification.',
              ],
            },
            independentPractice: {
              task: 'Create a SOAR playbook that sends a notification to a specified Teams channel when a high-severity alert triggers, and test the playbook by triggering a test alert.',
              hints: [
                'Use the playbook editor to add a "Post to a channel" action using Teams connector.',
                'Use the "Trigger playbook" feature to test with a sample alert.',
              ],
            },
            verification: {
              criteria: [
                'You can create a SOAR playbook.',
                'You can test the playbook and verify automated actions execute correctly.',
              ],
              howToCheck: 'Create a playbook, trigger a test alert, and verify the automated actions execute correctly.',
            },
            commonMistakes: [
              {
                mistake: 'Automating without proper validation; automated actions may have unintended consequences.',
                whyItOccurs: 'Automated responses can escalate situations or cause false positive actions.',
                howToAvoid: 'Always validate playbooks in a test environment before deploying to production.',
              },
              {
                mistake: 'Over-automating too quickly; complex incidents may require human decision-making.',
                whyItOccurs: 'Not all incidents are suitable for automation, especially those requiring contextual analysis.',
                howToAvoid: 'Start with simple, high-frequency automations and gradually expand.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is SOAR and how does it integrate with Microsoft Sentinel?',
                'What are the benefits of SOAR playbooks?',
                'What should be considered before automating incident response?',
              ],
              answers: [
                'SOAR (Security Orchestration, Automation, and Response) provides automation capabilities for incident response playbooks.',
                'Benefits include reduced analyst workload, faster response times, and consistent incident handling.',
                'Validate automation in test environments; avoid automating complex incidents; start with high-frequency, low-risk automations.',
              ],
            },
            notesPrompt: 'Document the playbook design, the automation steps, and the evaluation findings. Note any challenges encountered and lessons learned about Sentinel SOAR automation.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
          {
            id: 'lesson-03-04-06',
            title: 'Dashboards and Workbooks',
            moduleId: 'module-03-04-01',
            toolId: 'tool-03-04',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Create dashboards and workbooks for security data visualization in Microsoft Sentinel.',
              'Use workbooks to build interactive reports and visualizations.',
              'Share dashboards with stakeholders for operational awareness.',
            ],
            theory: 'Workbooks in Microsoft Sentinel provide a flexible canvas for creating interactive reports and visualizations from Log Analytics data. Dashboards provide a fixed set of tiles for quick operational awareness. Understanding workbook creation and dashboard configuration is essential for communicating security findings and maintaining operational situational awareness.',
            toolOverview: {
              whatItIs: 'Dashboard and workbook creation in Microsoft Sentinel.',
              whyItExists: 'Provides capabilities for visualizing security data and creating interactive reports for stakeholders. Essential for operational awareness and stakeholder communication.',
              problemsItSolves: ['Visualizing security data', 'Creating interactive reports', 'Supporting stakeholder communication'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Workbook canvas', 'Log Analytics integration', 'Interactive visualizations', 'Dashboard tiles'],
              strengths: ['Flexible report creation', 'Integration with Log Analytics data', 'Easy sharing and collaboration'],
              limitations: ['Workbook performance may degrade with large datasets', 'Dashboards are fixed and may not provide deep analysis', 'Customization may require familiarity with KQL and visualization tools'],
              professionalUse: 'Operational awareness, stakeholder reporting, security posture demonstration, incident tracking.',
              comparisonWithSimilar: 'Splunk dashboards, Tableau, and Grafana provide similar visualization capabilities. Sentinel workbooks offer integration with Log Analytics within the Azure ecosystem.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create a workbook',
                  description: 'Use the Sentinel workbook editor to create a new workbook with a query that visualizes security events over time.',
                  purpose: 'Learn to create a workbook.',
                },
                {
                  step: 2,
                  title: 'Add a dashboard tile',
                  description: 'Add the workbook as a tile to a Sentinel dashboard for quick operational awareness.',
                  purpose: 'Learn to add a dashboard tile.',
                },
              ],
              expectedObservations: [
                'The workbook is created with the selected query and visualization.',
                'The workbook is added as a tile to the dashboard and is accessible for operational awareness.',
              ],
            },
            independentPractice: {
              task: 'Create a workbook that visualizes authentication events by source IP over the last 24 hours, then add it as a tile to a Sentinel dashboard.',
              hints: [
                'Use the workbook editor to add a Log Analytics query, such as `Event | where EventType == "Login" | summarize count by SrcIP | render timechart`.',
                'Use the dashboard editor to add the workbook as a new tile.',
              ],
            },
            verification: {
              criteria: [
                'You can create a workbook with a Log Analytics query and visualization.',
                'You can add the workbook as a tile to a Sentinel dashboard.',
              ],
              howToCheck: 'Create a workbook with a query, visualize the results, and add it as a tile to a dashboard.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to optimize queries; workbooks may load slowly on large datasets.',
                whyItOccurs: 'Unoptimized Log Analytics queries can scan excessive data, impacting workbook performance.',
                howToAvoid: 'Use summarized queries and appropriate time ranges to optimize performance.',
              },
              {
                mistake: 'Overlooking the need to test workbook sharing settings; dashboards may not be visible to all stakeholders.',
                whyItOccurs: 'Dashboard sharing settings may restrict visibility to specific users or groups.',
                howToAvoid: 'Review and configure dashboard sharing settings to ensure stakeholders can access the dashboard.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you create a workbook in Microsoft Sentinel?',
                'What is the difference between a workbook and a dashboard?',
                'How do you share dashboards with stakeholders?',
              ],
              answers: [
                'Workbooks provide a flexible canvas for creating interactive visualizations from Log Analytics data.',
                'Dashboards provide a fixed set of tiles for quick operational awareness, while workbooks offer interactive, deep-dive analysis.',
                'Dashboard sharing is configured via the Azure portal permissions and Sentinel workspace settings.',
              ],
            },
            notesPrompt: 'Document the workbook creation process, the queries used, and the visualization results. Note any sharing settings configured and the dashboard tile configuration.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-04-07',
            title: 'Incident Response Workflows',
            moduleId: 'module-03-04-01',
            toolId: 'tool-03-04',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Conduct incident response using Microsoft Sentinel incident management features.',
              'Understand the incident lifecycle from detection to closure.',
              'Coordinate response actions across multiple tools and teams.',
            ],
            theory: 'Microsoft Sentinel provides incident management capabilities that enable analysts to track incidents from detection through to closure. Incidents are automatically generated from detection rules and can be enriched with data from connected sources. The incident workspace provides a centralized location for investigation, coordination, and documentation of response actions. Understanding the incident lifecycle is essential for effective incident response and maintaining a robust security posture.',
            toolOverview: {
              whatItIs: 'Incident management in Microsoft Sentinel.',
              whyItExists: 'Provides a structured workflow for tracking and managing incidents from detection to closure. Essential for effective incident response and maintaining a robust security posture.',
              problemsItSolves: ['Tracking incidents from detection to closure', 'Enriching incidents with contextual data', 'Coordinating response actions across teams'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Incident workspace', 'Automatic incident generation', 'Data enrichment', 'Task assignment and tracking'],
              strengths: ['Centralized incident tracking', 'Automatic generation from rules', 'Integration with Azure services for enrichment', 'Task assignment and tracking'],
              limitations: ['Incident data may be limited by configured data connectors', 'Complex incidents may require manual coordination beyond Sentinel capabilities', 'Incident closure may require human decision-making'],
              professionalUse: 'Incident response, lifecycle management, team coordination, documentation and reporting.',
              comparisonWithSimilar: 'ServiceNow, PagerDuty, and Wazuh provide similar incident management capabilities. Microsoft Sentinel offers native incident management within the Azure ecosystem.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create and investigate an incident',
                  description: 'Trigger a detection rule and observe the automatic incident creation. Use the incident workspace to investigate, assign tasks, and document findings.',
                  purpose: 'Learn to create and investigate an incident.',
                },
                {
                  step: 2,
                  title: 'Close the incident',
                  description: 'After investigation, close the incident with a summary of findings and recommended remediation actions.',
                  purpose: 'Learn to close an incident.',
                },
              ],
              expectedObservations: [
                'The detection rule triggers and an incident is automatically created.',
                'The incident workspace provides a centralized location for investigation and documentation.',
                'The incident can be closed with a summary of findings.',
              ],
            },
            independentPractice: {
              task: 'Trigger a sample detection rule, investigate the resulting incident using the incident workspace, and close the incident with a summary of findings and remediation actions.',
              hints: [
                'Use a rule that you have previously configured to trigger an incident.',
                'Use the incident workspace to add notes, assign tasks, and track progress toward closure.',
              ],
            },
            verification: {
              criteria: [
                'You can trigger a detection rule and observe incident creation.',
                'You can investigate an incident and close it with a summary of findings.',
              ],
              howToCheck: 'Trigger a detection rule, use the incident workspace to investigate, and close the incident with a summary.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to document investigation findings; incidents may be closed without complete information.',
                whyItOccurs: 'The incident workspace may be closed without thorough documentation, leading to loss of context for future reference.',
                howToAvoid: 'Always document findings, remediation actions, and lessons learned before closing an incident.',
              },
              {
                mistake: 'Closing incidents too quickly without thorough investigation; root causes may be missed.',
                whyItOccurs: 'Pressure to resolve incidents quickly may lead to superficial investigation.',
                howToAvoid: 'Follow the incident lifecycle thoroughly, ensuring all relevant data is reviewed and documented.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How does Microsoft Sentinel manage incidents from detection to closure?',
                'What are the key features of the incident workspace?',
                'Why is documentation important in incident management?',
              ],
              answers: [
                'Incidents are automatically generated from detection rules and tracked in the incident workspace.',
                'The incident workspace provides centralized tracking, data enrichment, task assignment, and documentation tools.',
                'Documentation ensures that remediation actions are clear and that future incidents can build on prior findings.',
              ],
            },
            notesPrompt: 'Document the incident lifecycle, from detection to closure, including the findings, remediation actions, and lessons learned. Note any challenges encountered and the effectiveness of the incident tracking process.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
        ],
      },
    ],
    order: 4,
  },
  {
    id: 'tool-03-05',
    name: 'Security Onion',
    description: 'Linux distribution for threat hunting, detection, and response. Bundled tools for SIEM, IDS, and packet capture.',
    domainId: 'domain-03',
    category: 'Platform',
    color: '#f59e0b',
    difficulty: 'Advanced',
    estimatedSessions: 8,
    modules: [
      {
        id: 'module-03-05-01',
        title: 'Security Onion Fundamentals',
        description: 'Introduction to Security Onion and basic setup.',
        lessons: [
          {
            id: 'lesson-03-05-01',
            title: 'Security Onion Fundamentals',
            moduleId: 'module-03-05-01',
            toolId: 'tool-03-05',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Familiarize yourself with the Security Onion interface.',
              'Understand the components of the Security Onion platform (IDS, Wazuh, ELK, etc.).',
              'Perform basic setup and configuration of Security Onion.',
            ],
            theory: 'Security Onion is a Linux distribution designed for threat hunting, detection, and response. It bundles several open-source security tools, including Suricata IDS, Wazuh SIEM, Elasticsearch, Logstash, and Kibana. Understanding the platform components and how they integrate is essential for effective use.',
            toolOverview: {
              whatItIs: 'Security Onion is a Linux distribution for threat hunting and security monitoring.',
              whyItExists: 'Provides a pre-configured, all-in-one platform for security monitoring built on proven open-source tools. Essential for organizations seeking a cost-effective security monitoring solution.',
              problemsItSolves: ['Simplifying security tool deployment', 'Providing integrated threat detection', 'Offering a comprehensive platform for SIEM, IDS, and packet capture'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Pre-configured Suricata IDS', 'Wazuh SIEM integration', 'Elasticsearch/Logstash/Kibana stack', 'Packet capture (Zeek)'],
              strengths: ['All-in-one platform', 'Cost-effective (open-source)', 'Integrated tool set', 'Based on proven open-source tools'],
              limitations: ['May require dedicated hardware for optimal performance', 'Configuration can be complex for initial setup', 'Resource-intensive on limited hardware'],
              professionalUse: 'Threat hunting, security monitoring, intrusion detection, SIEM, packet capture.',
              comparisonWithSimilar: 'Elastic Security, Wazuh, and commercial distributions provide similar capabilities. Security Onion is noted for its pre-configured integration and ease of deployment.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Boot Security Onion',
                  description: 'Boot the Security Onion ISO or virtual machine and log in to the interface.',
                  purpose: 'Learn to boot and access the Security Onion interface.',
                },
                {
                  step: 2,
                  title: 'Explore the dashboard',
                  description: 'Navigate the Security Onion dashboard to explore the integrated tools and their status.',
                  purpose: 'Learn to explore the Security Onion dashboard.',
                },
              ],
              expectedObservations: [
                'Security Onion boots successfully and the dashboard is accessible.',
                'The dashboard shows the status of integrated tools (IDS, SIEM, etc.).',
              ],
            },
            independentPractice: {
              task: 'Boot Security Onion (via ISO or VM), log in, and explore the dashboard to identify the integrated security tools and their status.',
              hints: [
                'Use default credentials if setting up locally.',
                'Navigate the interface to explore the different tool sections.',
              ],
            },
            verification: {
              criteria: [
                'You can boot Security Onion and access the interface.',
                'You can explore the dashboard and identify the integrated tools.',
              ],
              howToCheck: 'Boot the Security Onion ISO/VM, log in, and explore the dashboard to verify correct access.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to check system requirements; Security Onion requires adequate hardware resources.',
                whyItOccurs: 'Insufficient hardware can lead to performance issues or failure to boot properly.',
                howToAvoid: 'Review the Security Onion system requirements before deployment and ensure adequate CPU, memory, and disk resources.',
              },
              {
                mistake: 'Overlooking the need for network configuration; integrated tools may require proper network setup to capture traffic.',
                whyItOccurs: 'Misconfigured network settings can prevent IDS from capturing traffic or SIEM from receiving logs.',
                howToAvoid: 'Ensure proper network configuration, including interface selection and IP addressing, before relying on the tools.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is Security Onion and what tools does it bundle?',
                'What are the main components of the Security Onion platform?',
                'What are the strengths of using Security Onion for threat hunting?',
              ],
              answers: [
                'Security Onion is a Linux distribution that bundles Suricata IDS, Wazuh SIEM, Elasticsearch, Logstash, and Kibana.',
                'The platform provides integrated threat detection, security monitoring, and packet capture capabilities.',
                'Strengths include being cost-effective, providing an integrated tool set, and being based on proven open-source tools.',
              ],
            },
            notesPrompt: 'Document the Security Onion setup, the integrated tools observed, and any initial configuration steps performed. Note any differences from other security distributions you have used.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-03-05-02',
            title: 'Threat Hunting with Suricata',
            moduleId: 'module-03-05-01',
            toolId: 'tool-03-05',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use Suricata IDS for threat hunting in Security Onion.',
              'Construct Suricata rules for detecting suspicious network traffic.',
              'Verify detected threats in the Security Onion dashboard.',
            ],
            theory: 'Suricata is a high-performance network IDS engine that is bundled with Security Onion. It uses rule-based detection to identify suspicious network traffic, such as known attack patterns, malware communication, and policy violations. Understanding Suricata rule construction and how to hunt for threats using its alerts is essential for network-based threat detection.',
            toolOverview: {
              whatItIs: 'Suricata IDS threat hunting in Security Onion.',
              whyItExists: 'Provides network-based threat detection using rule-based analysis. Essential for identifying malicious network traffic and protocol-level anomalies.',
              problemsItSolves: ['Detecting known attack patterns', 'Identifying malware command-and-control communication', 'Monitoring policy violations in network traffic'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Rule-based detection', 'Packet logging', 'Flow generation', 'Alert integration with Wazuh'],
              strengths: ['High performance', 'Extensive rule set', 'Integration with Wazuh for correlated alerts'],
              limitations: ['Rule maintenance required; rules must be updated for new threats', 'May produce false positives on legitimate traffic', 'Performance may be impacted on high-volume networks'],
              professionalUse: 'Network threat detection, intrusion detection, malicious traffic analysis, protocol monitoring.',
              comparisonWithSimilar: 'Snort, Zeek, and commercial IDS solutions provide similar capabilities. Suricata offers high performance and integrated alerting with Wazuh.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Search Suricata alerts',
                  description: 'Use the Security Onion dashboard to search and filter Suricata alerts, observing the detected threats.',
                  purpose: 'Learn to search Suricata alerts.',
                },
                {
                  step: 2,
                  title: 'Identify a suspicious pattern',
                  description: 'Select an alert and analyze the corresponding network packet or flow to identify the suspicious pattern.',
                  purpose: 'Learn to analyze Suricata alerts.',
                },
              ],
              expectedObservations: [
                'Suricata alerts are displayed in the dashboard.',
                'The selected alert shows details about the detected network traffic.',
              ],
            },
            independentPractice: {
              task: 'Search the Suricata alerts in Security Onion and select one alert to analyze the corresponding network flow, identifying the suspicious pattern that triggered the alert.',
              hints: [
                'Use the dashboard alert browser to view and filter alerts.',
                'Select an alert to view the associated packet or flow details.',
              ],
            },
            verification: {
              criteria: [
                'You can search Suricata alerts in the Security Onion dashboard.',
                'You can analyze a selected alert and identify the suspicious pattern.',
              ],
              howToCheck: 'Search Suricata alerts and analyze a selected alert to verify the correct approach.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to update Suricata rules; outdated rules may miss new threats.',
                whyItOccurs: 'Suricata rules must be regularly updated to detect new attack patterns and malware signatures.',
                howToAvoid: 'Use rule update tools (e.g., OinkMaster, RulesENSE) to keep Suricata rules current.',
              },
              {
                mistake: 'Overlooking the difference between alerts and flows; alerts indicate detected threats, while flows provide traffic summaries.',
                whyItOccurs: 'The dashboard may display both alerts and flows, and confusing them can lead to misinterpretation.',
                howToAvoid: 'Focus on alerts for threat detection and use flows for traffic analysis and overview.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How does Suricata provide network threat detection in Security Onion?',
                'What are the key features of Suricata rules?',
                'How do alerts differ from flows in the Security Onion dashboard?',
              ],
              answers: [
                'Suricata uses rule-based analysis to identify suspicious network traffic and generates alerts for detected events.',
                'Suricata rules pattern-match against packet headers and payloads, with support for file extraction and flow generation.',
                'Alerts indicate specific detected threats; flows provide summarized network traffic data for analysis and overview.',
              ],
            },
            notesPrompt: 'Document the Suricata alerts observed, the rules that triggered them, and any analysis performed. Note any rule update procedures and the difference between alerts and flows.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-05-03',
            title: 'Log Analysis with Wazuh',
            moduleId: 'module-03-05-01',
            toolId: 'tool-03-05',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use Wazuh SIEM for log analysis in Security Onion.',
              'Construct Wazuh rules for log-based threat detection.',
              'Verify detected events in the Security Onion dashboard.',
            ],
            theory: 'Wazuh is a SIEM platform that is integrated into Security Onion for log analysis and security event monitoring. It provides agent-based log collection, rule-based analysis, and alert generation. Understanding Wazuh rule construction and how to analyze logs using the Wazuh interface is essential for host-based threat detection and incident investigation.',
            toolOverview: {
              whatItIs: 'Wazuh SIEM log analysis in Security Onion.',
              whyItExists: 'Provides host-based log analysis and security event monitoring integrated into the Security Onion platform. Essential for detecting threats on individual systems and correlating events across hosts.',
              problemsItSolves: ['Host-based log collection and analysis', 'Detecting system-level security events', 'Correlating events across multiple endpoints'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Agent-based log collection', 'Rule-based analysis', 'Alert generation', 'File integrity monitoring'],
              strengths: ['Integrated into Security Onion', 'Agent-based for comprehensive coverage', 'File integrity monitoring, vulnerability detection'],
              limitations: ['Agent deployment may require administrative privileges', 'Rule configuration may require tuning for specific environments', 'Performance impact on endpoints with many agents'],
              professionalUse: 'Host-based threat detection, log analysis, vulnerability monitoring, file integrity monitoring.',
              comparisonWithSimilar: 'Elastic Security, Splunk, and commercial SIEMs provide similar capabilities. Wazuh integrated into Security Onion offers a cost-effective, open-source alternative.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'View Wazuh alerts',
                  description: 'Use the Security Onion dashboard to view Wazuh alerts, observing the detected security events.',
                  purpose: 'Learn to view Wazuh alerts.',
                },
                {
                  step: 2,
                  title: 'Identify a security event',
                  description: 'Select an alert and examine the corresponding log source and details.',
                  purpose: 'Learn to identify security events.',
                },
              ],
              expectedObservations: [
                'Wazuh alerts are displayed in the Security Onion dashboard.',
                'The selected alert shows details about the log source and the security event.',
              ],
            },
            independentPractice: {
              task: 'View the Wazuh alerts in Security Onion and select one alert to examine the corresponding log source and event details.',
              hints: [
                'Use the dashboard alert browser to view Wazuh alerts.',
                'Select an alert to view the log source, event details, and any associated risk score.',
              ],
            },
            verification: {
              criteria: [
                'You can view Wazuh alerts in the Security Onion dashboard.',
                'You can examine a selected alert and identify the log source and event details.',
              ],
              howToCheck: 'View Wazuh alerts and select one to verify the log source and event details are displayed correctly.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to verify agent connectivity; Wazuh may not receive logs if agents are not properly configured.',
                whyItOccurs: 'Agents may not be installed, configured, or running, resulting in no log data being sent to Wazuh.',
                howToAvoid: 'Always verify agent status and connectivity after deployment, and check the Wazuh manager and agent logs for issues.',
              },
              {
                mistake: 'Overlooking the need for rule tuning; default rules may produce false positives.',
                whyItOccurs: 'Default Wazuh rules are comprehensive and may include checks that are not relevant to the specific environment.',
                howToAvoid: 'Review and tune rules based on the observed activity and environment-specific risks.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How does Wazuh provide log analysis in Security Onion?',
                'What are the key features of Wazuh rule-based analysis?',
                'How do you verify agent connectivity in the Wazuh interface?',
              ],
              answers: [
                'Wazuh agents collect logs from endpoints and the manager analyzes them using rule-based logic, generating alerts for detected security events.',
                'Wazuh rules pattern-match against log data, with support for correlation, frequency tracking, and risk scoring.',
                'Check the Wazuh manager dashboard and agent status to verify connectivity and log delivery.',
              ],
            },
            notesPrompt: 'Document the Wazuh alerts observed, the rules that triggered them, and any analysis performed. Note any rule tuning adjustments and the agent connectivity verification process.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-05-04',
            title: 'Packet Capture with Zeek',
            moduleId: 'module-03-05-01',
            toolId: 'tool-03-05',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use Zeek for network security monitoring in Security Onion.',
              'Construct Zeek scripts for custom network analysis.',
              'Verify captured data in the Security Onion dashboard.',
            ],
            theory: 'Zeek is a network security monitoring tool that is bundled with Security Onion. It provides deep analysis of network traffic, generating detailed logs of network connections, HTTP requests, DNS queries, and more. Understanding Zeek script construction and how to analyze captured data is essential for comprehensive network-based threat detection.',
            toolOverview: {
              whatItIs: 'Zeek network security monitoring in Security Onion.',
              whyItExists: 'Provides deep network traffic analysis and detailed protocol-level logging. Essential for identifying complex threats that may not be detected by IDS rule matching alone.',
              problemsItSolves: ['Deep protocol analysis', 'DNS query logging', 'HTTP request inspection', 'Custom script-based analysis'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Deep packet analysis', 'Protocol logging (HTTP, DNS, SMTP)', 'Custom scriptability', 'Integration with Wazuh alerts'],
              strengths: ['Deep protocol-level analysis', 'Extensible via scripts', 'Detailed logging of network events'],
              limitations: ['May generate large volumes of log data', 'Requires disk space for log storage', 'Script development requires familiarity with Zeek scripting language'],
              professionalUse: 'Network security monitoring, protocol analysis, custom threat detection, forensic analysis.',
              comparisonWithSimilar: 'tcpdump, Wireshark, and commercial protocol analyzers provide similar capabilities. Zeek offers deep analysis and scripting extensibility within Security Onion.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'View Zeek logs',
                  description: 'Use the Security Onion dashboard to view Zeek-generated logs, observing the captured network data.',
                  purpose: 'Learn to view Zeek logs.',
                },
                {
                  step: 2,
                  title: 'Identify a pattern in Zeek data',
                  description: 'Select a log type (e.g., HTTP logs) and analyze the captured data to identify patterns or suspicious activity.',
                  purpose: 'Learn to analyze Zeek data.',
                },
              ],
              expectedObservations: [
                'Zeek logs are displayed in the Security Onion dashboard.',
                'The selected log type shows detailed captured network data.',
              ],
            },
            independentPractice: {
              task: 'View the Zeek logs in Security Onion and select an HTTP log entry to analyze the captured request data, identifying any suspicious patterns.',
              hints: [
                'Use the dashboard log browser to view Zeek log types.',
                'Select an HTTP log entry to view the request details, including URL, method, and status code.',
              ],
            },
            verification: {
              criteria: [
                'You can view Zeek logs in the Security Onion dashboard.',
                'You can analyze a selected log entry and identify captured data patterns.',
              ],
              howToCheck: 'View Zeek logs and select an entry to verify the captured data is displayed correctly.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to manage disk space; Zeek logs can grow quickly and impact system performance.',
                whyItOccurs: 'Zeek generates detailed logs for every network connection, which can consume significant disk space over time.',
                howToAvoid: 'Configure log retention and rotation policies, and monitor disk usage regularly.',
              },
              {
                mistake: 'Overlooking the need for custom scripts; default Zeek analysis may not cover all required protocols or patterns.',
                whyItOccurs: 'The default Zeek installation provides broad protocol coverage, but custom scripts may be needed for specific analysis needs.',
                howToAvoid: 'Familiarize yourself with Zeek scripting and develop custom scripts for your specific threat detection requirements.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How does Zeek provide network security monitoring in Security Onion?',
                'What types of logs does Zeek generate by default?',
                'How do custom Zeek scripts extend analysis capabilities?',
              ],
              answers: [
                'Zeek provides deep analysis of network traffic, generating logs for connections, HTTP requests, DNS queries, and more.',
                'Default Zeek logs include connection, HTTP, DNS, and SMTP logs, with additional protocol logs available via configuration.',
                'Custom Zeek scripts extend analysis by pattern-matching against network data and generating custom alerts or logs.',
              ],
            },
            notesPrompt: 'Document the Zeek logs observed, the captured data types, and any analysis performed. Note any disk space management strategies and custom script development experiences.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-05-05',
            title: 'Elastic Stack Integration',
            moduleId: 'module-03-05-01',
            toolId: 'tool-03-05',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Integrate the Elastic Stack with Security Onion for enhanced analysis.',
              'Use KQL to query across Security Onion and Elasticsearch data.',
              'Build cross-platform investigations using integrated data sources.',
            ],
            theory: 'Security Onion can integrate with the Elastic Stack (Elasticsearch, Logstash, Kibana) for enhanced searching, analysis, and visualization. This integration enables analysts to leverage Elasticsearch\'s scalability and KQL\'s powerful querying capabilities across Security Onion data sources. Understanding this integration is essential for building comprehensive investigations that span host, network, and application layers.',
            toolOverview: {
              whatItIs: 'Elastic Stack integration with Security Onion.',
              whyItExists: 'Provides enhanced searching and analysis capabilities by leveraging Elasticsearch\'s scalability and KQL\'s querying power across Security Onion data sources. Essential for building comprehensive investigations across diverse data types.',
              problemsItSolves: ['Enhancing search capabilities', 'Leveraging Elasticsearch scalability', 'Enabling cross-platform investigations'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['KQL query support', 'Elasticsearch integration', 'Cross-data source analysis', 'Enhanced visualization'],
              strengths: ['Powerful KQL querying', 'Elasticsearch scalability for large datasets', 'Cross-platform investigation capabilities'],
              limitations: ['Configuration complexity in integrating two robust platforms', 'May require additional resources (Elasticsearch cluster)', 'Data model differences may require mapping adjustments'],
              professionalUse: 'Enhanced threat hunting, cross-platform investigation, scalable analysis, advanced visualization.',
              comparisonWithSimilar: 'Standalone Elastic Security, Splunk, and QRadar provide similar integration capabilities. Security Onion\'s integration offers a cost-effective approach using existing platform components.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Configure Elasticsearch integration',
                  description: 'Use the Security Onion integration setup to connect to an Elasticsearch cluster and enable KQL querying across Security Onion data.',
                  purpose: 'Learn to configure Elasticsearch integration.',
                },
                {
                  step: 2,
                  title: 'Execute a cross-platform KQL query',
                  description: 'Use KQL to query across Wazuh alerts and Suricata alerts, identifying correlated events across host and network layers.',
                  purpose: 'Learn to execute a cross-platform KQL query.',
                },
              ],
              expectedObservations: [
                'The Elasticsearch integration is configured and KQL querying is enabled across Security Onion data.',
                'The KQL query returns results spanning multiple data sources (e.g., alerts from Wazuh and Suricata).',
              ],
            },
            independentPractice: {
              task: 'Configure the Elasticsearch integration in Security Onion and execute a KQL query that correlates events from at least two different data sources (e.g., a Wazuh alert and a Suricata alert).',
              hints: [
                'Use the Security Onion integration setup menu to connect to Elasticsearch.',
                'Use KQL syntax such as `alert.type: suricata AND alert.type: wazuh` to correlate events.',
              ],
            },
            verification: {
              criteria: [
                'You can configure the Elasticsearch integration in Security Onion.',
                'You can execute a KQL query that correlates events across at least two data sources.',
              ],
              howToCheck: 'Configure the integration and execute a KQL query that spans multiple data sources, verifying the results include correlated events.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to properly map data fields between Security Onion and Elasticsearch; may result in failed queries.',
                whyItOccurs: 'Data model differences between the platforms can cause KQL queries to return no results or unexpected results.',
                howToAvoid: 'Review the field mappings and adjust the KQL query or configuration as needed to match the data structures.',
              },
              {
                mistake: 'Overlooking the resource requirements; Elasticsearch clusters can be resource-intensive.',
                whyItOccurs: 'Running Elasticsearch alongside Security Onion may impact performance if adequate resources are not allocated.',
                howToAvoid: 'Ensure adequate CPU, memory, and disk are allocated for the Elasticsearch cluster, and monitor performance after integration.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you integrate the Elastic Stack with Security Onion?',
                'What are the benefits of KQL querying across Security Onion data?',
                'What are the resource considerations for Elasticsearch integration?',
              ],
              answers: [
                'The integration is configured via the Security Onion setup menu, enabling connection to an Elasticsearch cluster.',
                'KQL enables powerful querying across diverse Security Onion data sources, facilitating cross-platform investigations.',
                'Elasticsearch clusters require adequate CPU, memory, and disk resources; inadequate allocation may impact performance of both Security Onion and Elasticsearch.',
              ],
            },
            notesPrompt: 'Document the Elasticsearch integration configuration, the KQL queries executed, and the cross-platform investigation results. Note any field mapping adjustments and performance observations.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
          {
            id: 'lesson-03-05-06',
            title: 'Security Onion Enterprise Features',
            moduleId: 'module-03-05-01',
            toolId: 'tool-03-05',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Understand Security Onion enterprise capabilities and extensions.',
              'Evaluate the trade-offs between the open-source and enterprise versions.',
              'Plan a Security Onion deployment for a small-to-medium organization.',
            ],
            theory: 'Security Onion offers enterprise extensions that provide additional features such as centralized management, advanced reporting, and enhanced support. While the open-source version provides comprehensive security monitoring capabilities, the enterprise version adds tools for large-scale deployments and organizational needs. Evaluating these trade-offs is essential for planning a security monitoring deployment that matches organizational requirements and budget.',
            toolOverview: {
              whatItIs: 'Security Onion enterprise features and deployment planning.',
              whyItExists: 'Provides additional capabilities for large-scale deployments and organizational security needs. Essential for planning security monitoring infrastructure that matches organizational requirements.',
              problemsItSolves: ['Centralized management for large deployments', 'Advanced reporting and analytics', 'Enhanced support and SLAs'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Centralized management console', 'Advanced reporting', 'Enhanced support', 'Scaling tools'],
              strengths: ['Organizational-scale deployment capabilities', 'Advanced analytics and reporting', 'Official support and SLAs'],
              limitations: ['Enterprise features may require additional licensing costs', 'Some features may overlap with existing tools in the organization', 'Migration from open-source to enterprise may require planning'],
              professionalUse: 'Large-scale security monitoring deployment, organizational security planning, enterprise-grade support.',
              comparisonWithSimilar: 'Commercial SIEM platforms (e.g., Splunk, QRadar) provide enterprise-grade features. Security Onion offers a cost-effective open-source alternative with optional enterprise extensions.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Evaluate enterprise features',
                  description: 'Review the Security Onion enterprise documentation to identify features relevant to your organization, such as centralized management or advanced reporting.',
                  purpose: 'Learn to evaluate enterprise features.',
                },
                {
                  step: 2,
                  title: 'Plan a deployment',
                  description: 'Based on organizational size and requirements, plan a Security Onion deployment (open-source or enterprise), including hardware recommendations and component selection.',
                  purpose: 'Learn to plan a Security Onion deployment.',
                },
              ],
              expectedObservations: [
                'The enterprise documentation is reviewed and relevant features are identified.',
                'A deployment plan is created, including hardware recommendations and component selection.',
              ],
            },
            independentPractice: {
              task: 'Based on a sample organizational scenario (e.g., 500 employees, branch offices), plan a Security Onion deployment, including whether to use the open-source or enterprise version, recommended hardware, and key component selection.',
              hints: [
                'Consider factors such as budget, IT staff expertise, and required features (e.g., centralized management).',
                'Use the Security Onion hardware guidelines to recommend specifications.',
              ],
            },
            verification: {
              criteria: [
                'You can evaluate Security Onion enterprise features relevant to an organizational scenario.',
                'You can plan a Security Onion deployment including version selection and hardware recommendations.',
              ],
              howToCheck: 'Review the enterprise documentation and create a deployment plan based on the sample organizational scenario, verifying the correct approach.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to consider organizational needs; selecting enterprise features that are unnecessary or insufficient features that are critical.',
                whyItOccurs: 'Deployment planning may overlook key organizational requirements or include features that do not provide value.',
                howToAvoid: 'Align feature selection with organizational goals, budget, and IT staff expertise.',
              },
              {
                mistake: 'Underestimating hardware requirements; deployment may experience performance issues.',
                whyItOccurs: 'Security Onion is resource-intensive, and inadequate hardware can lead to performance degradation or failure to function properly.',
                howToAvoid: 'Follow the Security Onion hardware guidelines and allocate sufficient resources based on expected log volume and concurrent users.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What are the differences between Security Onion open-source and enterprise versions?',
                'What factors should be considered when planning a Security Onion deployment?',
                'How do hardware requirements vary based on organizational size?',
              ],
              answers: [
                'The open-source version provides comprehensive security monitoring capabilities, while the enterprise version adds centralized management, advanced reporting, and enhanced support.',
                'Key considerations include budget, IT staff expertise, organizational size, and required features (e.g., centralized management, advanced reporting).',
                'Hardware requirements vary based on expected log volume, number of concurrent users, and whether the enterprise version\'s centralized management is used.',
              ],
            },
            notesPrompt: 'Document the enterprise feature evaluation, the deployment plan, and the rationale for version selection and hardware recommendations. Note any organizational considerations and lessons learned about Security Onion deployment planning.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
        ],
      },
    ],
    order: 5,
  },
  {
    id: 'tool-03-06',
    name: 'Graylog',
    description: 'Open source log management platform. Collect, index, and analyze log data from distributed systems.',
    domainId: 'domain-03',
    category: 'Log Management',
    color: '#ef4444',
    difficulty: 'Intermediate',
    estimatedSessions: 6,
    modules: [
      {
        id: 'module-03-06-01',
        title: 'Graylog Fundamentals',
        description: 'Introduction to Graylog and basic setup.',
        lessons: [
          {
            id: 'lesson-03-06-01',
            title: 'Graylog Fundamentals',
            moduleId: 'module-03-06-01',
            toolId: 'tool-03-06',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Familiarize yourself with the Graylog interface.',
              'Understand the components of the Graylog platform (server, input, output, streams).',
              'Perform basic setup and configuration of Graylog.',
            ],
            theory: 'Graylog is an open-source log management platform designed to collect, index, and analyze log data from distributed systems. It provides a centralized interface for managing log sources, performing searches, and creating alerts. The platform consists of a Graylog server, MongoDB for storage, and Elasticsearch for indexing. Understanding the core components is essential for effective log management.',
            toolOverview: {
              whatItIs: 'Graylog is an open-source log management platform.',
              whyItExists: 'Provides a cost-effective solution for centralized log management and analysis. Essential for organizations seeking to leverage open-source tools for log collection and visualization.',
              problemsItSolves: ['Centralizing log data from multiple sources', 'Providing searchable log archives', 'Enabling alerting on log patterns'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Web interface', 'MongoDB storage', 'Elasticsearch indexing', 'Stream-based filtering', 'Alert management'],
              strengths: ['Open-source and cost-effective', 'Flexible data input options', 'Powerful search and filtering', 'Stream-based alerting'],
              limitations: ['May require configuration for optimal performance', 'MongoDB and Elasticsearch administration may require expertise', 'Performance can be impacted by data volume'],
              professionalUse: 'Log management, centralized log analysis, alerting, security monitoring.',
              comparisonWithSimilar: 'Splunk, ELK Stack, and Sumo Logic provide similar log management capabilities. Graylog offers a cost-effective open-source alternative with a focused web interface.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Access Graylog interface',
                  description: 'Start Graylog (typically via Docker or direct installation) and access the web interface at http://localhost:9000.',
                  purpose: 'Learn to access the Graylog interface.',
                },
                {
                  step: 2,
                  title: 'Explore the dashboard',
                  description: 'Navigate the Graylog dashboard to explore available inputs and streams.',
                  purpose: 'Learn to explore the Graylog dashboard.',
                },
              ],
              expectedObservations: [
                'The Graylog interface loads successfully at the default URL.',
                'The dashboard provides access to inputs and streams configuration.',
              ],
            },
            independentPractice: {
              task: 'Start Graylog, access the web interface at localhost:9000, and explore the dashboard to identify where inputs and streams are configured.',
              hints: [
                'Use default credentials (admin/admin) if setting up locally.',
                'Navigate the left sidebar to explore different sections.',
              ],
            },
            verification: {
              criteria: [
                'You can access the Graylog interface.',
                'You can explore the dashboard and identify key sections.',
              ],
              howToCheck: 'Start Graylog, access the interface at localhost:9000, and explore the dashboard layout.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to ensure MongoDB and Elasticsearch are running; Graylog requires both to function.',
                whyItOccurs: 'Graylog depends on MongoDB for metadata storage and Elasticsearch for log indexing; without them, the interface may be empty or non-functional.',
                howToAvoid: 'Always verify that MongoDB and Elasticsearch are running before starting Graylog.',
              },
              {
                mistake: 'Overlooking the need for input configuration; logs will not be collected without configured inputs.',
                whyItOccurs: 'Graylog inputs define how log data is received (e.g., GELF, Syslog, CSV); without configured inputs, no data is ingested.',
                howToAvoid: 'Configure at least one input before relying on Graylog for log analysis.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is Graylog and what are its core components?',
                'What are the main features of the Graylog platform?',
                'What are the strengths of using Graylog for log management?',
              ],
              answers: [
                'Graylog is an open-source log management platform that centralizes log data from distributed systems.',
                'The core components are the Graylog server, MongoDB, and Elasticsearch. Key features include a web interface, search, filtering, and stream-based alerting.',
                'Strengths include being cost-effective, offering flexible data input options, and providing powerful search and filtering capabilities.',
              ],
            },
            notesPrompt: 'Document the Graylog setup, the core components observed, and any initial configuration steps performed. Note any differences from other log management tools you have used.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-03-06-02',
            title: 'Input Configuration and Log Collection',
            moduleId: 'module-03-06-01',
            toolId: 'tool-03-06',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Configure Graylog inputs to collect log data from various sources.',
              'Understand different input types (GELF, Syslog, CSV, etc.).',
              'Verify that log data is appearing in the Graylog dashboard.',
            ],
            theory: 'Graylog inputs define how log data is received by the platform. Different input types support various protocols and formats, including GELF (Graylog Extended Log Format), Syslog, CSV, and JSON. Configuring inputs is the first step in ensuring that log data from various sources is collected and made available for analysis.',
            toolOverview: {
              whatItIs: 'Graylog input configuration for log collection.',
              whyItExists: 'Ensures that log data from diverse sources is collected and made available in the Graylog platform. Without configured inputs, no log data is ingested.',
              problemsItSolves: ['Collecting logs from different protocols', 'Supporting various log formats', 'Providing unified log collection for analysis'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['GELF input', 'Syslog input', 'CSV input', 'JSON input', 'HTTP input'],
              strengths: ['Wide range of input protocols', 'Simple configuration for common formats', 'Support for custom inputs'],
              limitations: ['Some protocols may require additional configuration', 'Input performance may vary based on volume', 'Some third-party sources may require custom input configuration'],
              professionalUse: 'Log collection from diverse sources, ensuring data is available for analysis, integrating third-party logging systems.',
              comparisonWithSimilar: 'Filebeat, Fluentd, and rsyslog provide similar log collection capabilities. Graylog offers a web-based input configuration within the management platform.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Add a Syslog input',
                  description: 'Use the Graylog input configuration menu to add a Syslog input listening on the default port (UDP 514).',
                  purpose: 'Learn to add a Syslog input.',
                },
                {
                  step: 2,
                  title: 'Verify log ingestion',
                  description: 'Send a test Syslog message and verify that it appears in the Graylog dashboard.',
                  purpose: 'Learn to verify log ingestion.',
                },
              ],
              expectedObservations: [
                'The Syslog input is configured and listening on the default port.',
                'The test message appears in the Graylog dashboard with proper parsing.',
              ],
            },
            independentPractice: {
              task: 'Configure a Syslog input in Graylog and send a test message to verify that it appears in the dashboard.',
              hints: [
                'Use the "Inputs" menu to add a new Syslog input.',
                'Use a Syslog client or send a test message from a device configured to use the Graylog input.',
              ],
            },
            verification: {
              criteria: [
                'You can configure a Graylog input for log collection.',
                'You can verify that log data is appearing in the dashboard.',
              ],
              howToCheck: 'Configure an input, send a test message, and verify it appears in the Graylog dashboard.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to open firewall ports; input may not receive data.',
                whyItOccurs: 'Firewalls may block the input protocol port, preventing data from reaching Graylog.',
                howToAvoid: 'Ensure the necessary ports are open (e.g., UDP 514 for Syslog) before configuring the input.',
              },
              {
                mistake: 'Overlooking the need for matching input alert rules; logs may not trigger expected alerts.',
                whyItOccurs: 'Alert rules may be configured for specific fields or patterns that are not present in the incoming log format.',
                howToAvoid: 'Review alert rule configurations and ensure they match the expected log format and fields.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What are the different types of Graylog inputs?',
                'How do you configure a Syslog input in Graylog?',
                'What are common challenges in input configuration?',
              ],
              answers: [
                'Graylog supports inputs including GELF, Syslog, CSV, JSON, and HTTP, each supporting different protocols and formats.',
                'Use the "Inputs" menu to configure a new Syslog input, specifying the protocol (UDP/TCP) and port (default 514).',
                'Challenges include firewall configuration, protocol matching, and ensuring the sending system uses the correct format.',
              ],
            },
            notesPrompt: 'Document the input configuration, the sources configured, and any challenges encountered. Note the input protocol and port settings, and any alert rule adjustments made.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-03-06-03',
            title: 'Search and Filtering',
            moduleId: 'module-03-06-01',
            toolId: 'tool-03-06',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Perform complex searches and filtering in Graylog.',
              'Use Graylog search syntax to find specific log entries.',
              'Build saved searches for recurring analysis.',
            ],
            theory: 'Graylog provides a powerful search interface for finding specific log entries across large datasets. The search syntax supports field filtering, wildcard matching, negation, and boolean operators. Building saved searches enables analysts to quickly revisit recurring analysis patterns and track specific types of events over time.',
            toolOverview: {
              whatItIs: 'Graylog search and filtering capabilities.',
              whyItExists: 'Provides a powerful search interface for navigating large log datasets. Essential for quickly identifying specific events, patterns, or anomalies in centralized log data.',
              problemsItSolves: ['Finding specific log entries in large datasets', 'Identifying patterns or anomalies', 'Supporting recurring analysis via saved searches'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Field filtering', 'Wildcard and fuzzy matching', 'Boolean operators', 'Saved searches', 'Stream creation'],
              strengths: ['Flexible search syntax', 'Support for large datasets', 'Saved searches for recurring analysis'],
              limitations: ['Search performance may degrade on extremely large datasets without proper filtering', 'Complex search syntax may require familiarity with Graylog query language', 'Saved searches are user-specific and may need sharing for team collaboration'],
              professionalUse: 'Log analysis, threat identification, incident investigation, recurring pattern tracking.',
              comparisonWithSimilar: 'Elasticsearch DSL, Splunk SPL, and Kibana search provide similar capabilities. Graylog offers a streamlined web-based search interface focused on log management.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Perform a basic search',
                  description: 'Use the Graylog search bar to search for log entries containing a specific field value, such as `error` or a specific IP address.',
                  purpose: 'Learn to perform a basic search.',
                },
                {
                  step: 2,
                  title: 'Use field filtering to narrow results',
                  description: 'Use the field filtering interface to narrow search results to a specific field, such as `source IP` or `event name`.',
                  purpose: 'Learn to use field filtering.',
                },
              ],
              expectedObservations: [
                'The search returns matching log entries.',
                'Field filtering narrows the results to entries matching the specified field criteria.',
              ],
            },
            independentPractice: {
              task: 'Perform a search for log entries containing a specific error message or IP address, and use field filtering to narrow results to a specific source or field.',
              hints: [
                'Use the search bar with field-value pairs, such as `field_name: value`.',
                'Use the field filtering sidebar to add additional criteria to narrow results.',
              ],
            },
            verification: {
              criteria: [
                'You can perform a basic search in Graylog.',
                'You can use field filtering to narrow search results.',
              ],
              howToCheck: 'Perform a basic search and use field filtering to verify the results are narrowed correctly.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to use proper field names; search results may be broader than expected.',
                whyItOccurs: 'Graylog search is field-specific; using incorrect or unnamed fields returns broader results.',
                howToAvoid: 'Use the field explorer or search suggestions to identify available field names.',
              },
              {
                mistake: 'Overlooking the need for time range filters; searches may return excessive historical data.',
                whyItOccurs: 'Without time range filters, searches may scan the entire log archive, impacting performance and result relevance.',
                howToAvoid: 'Always include a time range filter in searches to focus on relevant time periods.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you search for log entries in Graylog?',
                'What is the Graylog search syntax for field filtering?',
                'How do you create a saved search?',
              ],
              answers: [
                'Graylog search supports field filtering using the format `field_name: value`, boolean operators, wildcard matching, and time range filtering.',
                'Field filtering uses the format `field_name: value` within the search bar or the filtering sidebar.',
                'Saved searches are created by performing a search and clicking "Save", providing a name and optional sharing settings.',
              ],
            },
            notesPrompt: 'Document the search queries used, the field filtering criteria, and the results obtained. Note any field name discoveries and the saved search creation process.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-06-04',
            title: 'Streams and Alerting',
            moduleId: 'module-03-06-01',
            toolId: 'tool-03-06',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Create streams and alert rules in Graylog.',
              'Understand how streams filter and categorize log entries.',
              'Configure alert rules to notify on specific log patterns.',
            ],
            theory: 'Streams in Graylog are dynamic filtered views of log data based on search criteria. They enable analysts to categorize and focus on specific types of events. Alert rules can be attached to streams to trigger notifications when specific log patterns are detected. Understanding stream creation and alert configuration is essential for proactive monitoring and timely incident response.',
            toolOverview: {
              whatItIs: 'Graylog stream and alert configuration.',
              whyItExists: 'Provides dynamic filtered views of log data and notification capabilities for detected patterns. Essential for proactive monitoring and timely incident response.',
              problemsItSolves: ['Categorizing log data into meaningful views', 'Enabling proactive monitoring for specific patterns', 'Triggering notifications on detected anomalies'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Stream creation with search criteria', 'Alert rule configuration', 'Notification channels (email, webhook)', 'Stream priority and ordering'],
              strengths: ['Dynamic filtering for focused analysis', 'Configurable notification channels', 'Stream priority for organizing views'],
              limitations: ['Stream search criteria may impact performance on large datasets', 'Alert fatigue may result from poorly tuned rules', 'Notification delivery may be affected by integration issues'],
              professionalUse: 'Proactive monitoring, incident trigger, categorized log analysis, alert lifecycle management.',
              comparisonWithSimilar: 'Splunk alerts, Elasticsearch watcher, and Wazuh alerting provide similar capabilities. Graylog offers stream-based alerting within the open-source log management platform.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create a stream',
                  description: 'Use the Graylog stream creation menu to create a stream filtered by a specific search criterion, such as `error` in the message field.',
                  purpose: 'Learn to create a stream.',
                },
                {
                  step: 2,
                  title: 'Configure an alert rule',
                  description: 'Attach an alert rule to the stream to trigger an email notification when the stream receives matching log entries.',
                  purpose: 'Learn to configure an alert rule.',
                },
              ],
              expectedObservations: [
                'The stream is created and displays log entries matching the search criterion.',
                'The alert rule is configured and an email notification is sent when the stream receives matching entries.',
              ],
            },
            independentPractice: {
              task: 'Create a stream filtered by a specific criterion (e.g., `warning` in the message field) and configure an alert rule to send an email notification when matching entries are received.',
              hints: [
                'Use the "Streams" menu to create a new stream with the desired search criterion.',
                'Use the "Alerts" menu to create a new alert rule, selecting the stream and notification channel.',
              ],
            },
            verification: {
              criteria: [
                'You can create a stream with search criteria.',
                'You can configure an alert rule attached to the stream.',
              ],
              howToCheck: 'Create a stream with a search criterion, configure an alert rule, and verify the alert triggers by sending a matching log entry.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to tune alert thresholds; may produce alert fatigue.',
                whyItOccurs: 'Alert rules that trigger too frequently can overwhelm analysts, leading to alert fatigue and potentially missed critical alerts.',
                howToAvoid: 'Start with conservative alert conditions and tune based on observed activity and severity.',
              },
              {
                mistake: 'Failing to verify alert notification delivery; emails may be silently dropped.',
                whyItOccurs: 'Email servers, firewalls, or integration misconfigurations can prevent alert notifications from being delivered.',
                howToAvoid: 'Always test alert delivery after configuration, and verify that notifications are received at the configured address.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you create a stream in Graylog?',
                'How do you configure an alert rule in Graylog?',
                'What are common challenges in alert configuration?',
              ],
              answers: [
                'Streams are created via the "Streams" menu using search criteria to filter log entries.',
                'Alert rules are created via the "Alerts" menu, with options for notification channels such as email or webhook.',
                'Tuning prevents alert fatigue; always test alert delivery after configuration.',
              ],
            },
            notesPrompt: 'Document the stream creation search criteria, the alert rule configuration, and the notification channel selected. Note any tuning adjustments made to reduce alert fatigue and the alert delivery verification process.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-06-05',
            title: 'Custom Alert Rules and Webhooks',
            moduleId: 'module-03-06-01',
            toolId: 'tool-03-06',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Create custom alert rules and webhook integrations in Graylog.',
              'Understand how to integrate Graylog alerts with external systems.',
              'Test webhook delivery to verify notifications are received by external systems.',
            ],
            theory: 'Graylog allows the creation of custom alert rules with advanced conditions and webhook integrations that can notify external systems such as Slack, PagerDuty, or custom APIs. Understanding custom rule construction and webhook configuration is essential for integrating log management with existing incident response workflows and automation platforms.',
            toolOverview: {
              whatItIs: 'Custom alert rules and webhook integrations in Graylog.',
              whyItExists: 'Provides the ability to integrate Graylog alerts with external incident response platforms and automation tools. Essential for extending monitoring capabilities beyond the Graylog interface.',
              problemsItSolves: ['Integrating with external alerting systems', 'Automating responses to detected patterns', 'Supporting custom workflows via webhooks'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Custom alert rule conditions', 'Webhook configuration (Slack, PagerDuty, custom APIs)', 'Alert severity and routing', 'Webhook testing'],
              strengths: ['Flexible custom rule conditions', 'Integration with widely-used platforms (Slack, PagerDuty)', 'Support for custom APIs'],
              limitations: ['Webhook delivery may be affected by network or integration issues', 'Custom rule construction may require familiarity with Graylog query language', 'Some third-party integrations may require API familiarity'],
              professionalUse: 'Integrating with incident response platforms, automating workflows, extending monitoring to external systems.',
              comparisonWithSimilar: 'Splunk alerts, PagerDuty, and ElastialayerWatcher provide similar integration capabilities. Graylog offers webhook-based integration within the open-source log management platform.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create a custom alert rule',
                  description: 'Use the Graylog alert creation menu to create a custom rule with a specific condition, such as detecting a specific error pattern followed by a critical event.',
                  purpose: 'Learn to create a custom alert rule.',
                },
                {
                  step: 2,
                  title: 'Configure a webhook integration',
                  description: 'Set up a webhook to send alert notifications to a Slack channel or custom API endpoint.',
                  purpose: 'Learn to configure a webhook integration.',
                },
              ],
              expectedObservations: [
                'The custom alert rule is created and appears in the alert management interface.',
                'The webhook is configured and test notifications are sent to the selected external system.',
              ],
            },
            independentPractice: {
              task: 'Create a custom alert rule that triggers on a specific log pattern (e.g., repeated failed login attempts) and configure a webhook to send a notification to a specified Slack channel.',
              hints: [
                'Use the "Alerts" menu to create a new custom rule with the desired condition.',
                'Use the webhook configuration menu to specify the Slack incoming webhook URL or custom API endpoint.',
              ],
            },
            verification: {
              criteria: [
                'You can create a custom alert rule in Graylog.',
                'You can configure a webhook integration and test notification delivery.',
              ],
              howToCheck: 'Create a custom alert rule, configure the webhook, and test the notification delivery to verify the correct approach.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to test webhook delivery; notifications may be silently dropped by the external system.',
                whyItOccurs: 'The external system (e.g., Slack, custom API) may reject the webhook request due to authentication, formatting, or network issues.',
                howToAvoid: 'Always use the test webhook feature after configuration, and verify that notifications are received at the external system.',
              },
              {
                mistake: 'Overly complex custom rule conditions; may produce false positives or fail to trigger.',
                whyItOccurs: 'Complex conditions with multiple nested criteria may not match expected log patterns or may be too restrictive.',
                howToAvoid: 'Start with simple conditions and gradually add complexity, testing after each adjustment.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you create custom alert rules in Graylog?',
                'What webhook integrations are available in Graylog?',
                'How do you test webhook delivery?',
              ],
              answers: [
                'Custom alert rules are created via the "Alerts" menu using advanced Graylog query language conditions.',
                'Webhook integrations support Slack incoming webhooks, PagerDuty, and custom API endpoints.',
                'The alert creation interface includes a "Test webhook" feature to send a test notification to the configured endpoint.',
              ],
            },
            notesPrompt: 'Document the custom alert rule conditions, the webhook configuration (including the endpoint URL and any authentication), and the test results. Note any delivery issues and the tuning adjustments made to rule conditions.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
          {
            id: 'lesson-03-06-06',
            title: 'Graylog Extensions and Performance tuning',
            moduleId: 'module-03-06-01',
            toolId: 'tool-03-06',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Understand Graylog extensions and performance tuning techniques.',
              'Apply tuning strategies for large-scale log deployment.',
              'Evaluate monitoring and maintenance requirements for Graylog production environments.',
            ],
            theory: 'Graylog extensions provide additional functionality through plugins and custom modules. Performance tuning is essential for maintaining optimal performance in production environments, including managing Elasticsearch index lifecycle, optimizing MongoDB performance, and configuring input processing rates. Understanding these topics is essential for operating Graylog at scale and ensuring long-term reliability.',
            toolOverview: {
              whatItIs: 'Graylog extensions and performance tuning.',
              whyItExists: 'Provides capabilities for extending Graylog functionality and maintaining optimal performance in production environments. Essential for operating Graylog at scale and ensuring long-term reliability.',
              problemsItSolves: ['Extending platform functionality via plugins', 'Optimizing performance for large data volumes', 'Ensuring long-term reliability and stability'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Plugin system', 'Index lifecycle management', 'MongoDB performance tuning', 'Input rate limiting'],
              strengths: ['Flexibility via extensions', 'Proven tuning strategies for large deployments', 'Community-supported best practices'],
              limitations: ['Plugin availability and compatibility may vary', 'Performance tuning may require expertise in Elasticsearch and MongoDB', 'Production monitoring requires ongoing attention'],
              professionalUse: 'Operating Graylog at scale, extending platform functionality, ensuring long-term reliability.',
              comparisonWithSimilar: 'Splunk performance tools, Elasticsearch monitoring, and commercial log management platforms provide similar capabilities. Graylog offers open-source extensions and tuning guidance.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Configure index lifecycle management',
                  description: 'Use the Graylog management menu to configure index lifecycle policies, including retention periods and rollover criteria.',
                  purpose: 'Learn to configure index lifecycle management.',
                },
                {
                  step: 2,
                  title: 'Apply input rate limiting',
                  description: 'Configure input rate limiting to manage throughput and prevent performance degradation during high-volume log ingestion.',
                  purpose: 'Learn to apply input rate limiting.',
                },
              ],
              expectedObservations: [
                'The index lifecycle policy is configured with retention and rollover criteria.',
                'The input rate limiting is applied and throughput is managed during high-volume ingestion.',
              ],
            },
            independentPractice: {
              task: 'Configure index lifecycle management with a 90-day retention period and rollover at 30GB, and apply input rate limiting of 10,000 messages per second.',
              hints: [
                'Use the "System" > "Indices" menu to configure lifecycle policies.',
                'Use the "Inputs" menu to configure rate limiting settings for the desired input.',
              ],
            },
            verification: {
              criteria: [
                'You can configure index lifecycle management with retention and rollover criteria.',
                'You can apply input rate limiting to manage throughput.',
              ],
              howToCheck: 'Configure the index lifecycle policy and input rate limiting, and verify the settings are applied in the Graylog management interface.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to monitor Elasticsearch cluster health; index issues may impact Graylog performance.',
                whyItOccurs: 'Graylog depends on Elasticsearch for log indexing; cluster health issues (e.g., full disk, unassigned shards) can impact functionality.',
                howToAvoid: 'Regularly monitor Elasticsearch cluster health using the Elasticsearch API or Kibana health page.',
              },
              {
                mistake: 'Overlooking the need for regular MongoDB maintenance; may impact Graylog metadata performance.',
                whyItOccurs: 'MongoDB metadata operations can degrade over time without regular maintenance (e.g., compaction, index optimization).',
                howToAvoid: 'Schedule regular MongoDB maintenance tasks and monitor metadata performance.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What are Graylog extensions and how are they used?',
                'What are the key performance tuning strategies for Graylog?',
                'How do you ensure long-term reliability in production environments?',
              ],
              answers: [
                'Graylog extensions provide additional functionality through plugins and custom modules, available via the Graylog Marketplace or custom development.',
                'Key tuning strategies include index lifecycle management, MongoDB performance optimization, and input rate limiting to manage throughput.',
                'Long-term reliability requires ongoing monitoring of Elasticsearch and MongoDB health, regular maintenance tasks, and capacity planning based on log volume growth.',
              ],
            },
            notesPrompt: 'Document the index lifecycle management configuration, the input rate limiting settings, and any extension plugins installed. Note any performance observations and maintenance tasks performed.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
        ],
      },
    ],
    order: 6,
  },
  {
    id: 'tool-03-07',
    name: 'Sysmon',
    description: 'Windows system monitor. Detailed Windows event logging for security visibility, essential for endpoint telemetry and incident investigation.',
    domainId: 'domain-03',
    category: 'Endpoint',
    color: '#8b5cf6',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [
      {
        id: 'module-03-07-01',
        title: 'Sysmon Fundamentals',
        description: 'Introduction to Sysmon and basic setup.',
        lessons: [
          {
            id: 'lesson-03-07-01',
            title: 'Sysmon Fundamentals',
            moduleId: 'module-03-07-01',
            toolId: 'tool-03-07',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Familiarize yourself with the Sysmon interface and configuration.',
              'Understand the role of Sysmon in Windows event logging and security telemetry.',
              'Perform basic installation and configuration of Sysmon.',
            ],
            theory: 'Sysmon (System Monitor) is a Windows system service and device driver that monitors and logs system activity to the Windows Event Log. It provides detailed process creation, file modification, and network connection events that are essential for endpoint telemetry and incident investigation. Unlike the default Windows monitoring, Sysmon provides comprehensive visibility into processes and events that are otherwise not logged.',
            toolOverview: {
              whatItIs: 'Sysmon is a Windows system service and device driver that monitors and logs system activity to the Windows Event Log.',
              whyItExists: 'Provides detailed Windows event logging for security visibility, essential for endpoint telemetry and incident investigation. Essential for security monitoring environments that require comprehensive endpoint visibility.',
              problemsItSolves: ['Enhancing Windows event logging', 'Providing detailed process creation events', 'Capturing network connection events'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Process creation monitoring', 'File creation/modification tracking', 'Network connection logging'],
              strengths: ['Comprehensive endpoint visibility', 'Integrates with ELK/EFG stacks', 'Lightweight system impact'],
              limitations: ['Requires Windows system administrator privileges for installation', 'May generate significant event volume', 'Configuration requires understanding of event IDs and XML parsing'],
              professionalUse: 'Endpoint telemetry, incident investigation, threat hunting, forensic analysis.',
              comparisonWithSimilar: 'Windows Event Viewer provides basic monitoring. Sysmon offers detailed, comprehensive event logging beyond the default Windows capabilities.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Install Sysmon',
                  description: 'Download and install Sysmon, configuring the provided XML configuration file for desired event monitoring.',
                  purpose: 'Learn to install Sysmon.',
                },
                {
                  step: 2,
                  title: 'Verify event logging',
                  description: 'Check the Windows Event Viewer under Applications and Services Logs > Microsoft > Windows > Sysmon to confirm events are being logged.',
                  purpose: 'Learn to verify Sysmon event logging.',
                },
              ],
              expectedObservations: [
                'Sysmon is installed and running as a Windows service.',
                'The Windows Event Viewer shows Sysmon events under the specified log.',
              ],
            },
            independentPractice: {
              task: 'Install Sysmon using the provided installer and XML configuration, then verify that events appear in the Windows Event Viewer under the Sysmon log.',
              hints: [
                'Use the default configuration for initial setup, then customize the XML as needed.',
                'Check the Event Viewer under "Applications and Services Logs" > "Microsoft" > "Windows" > "Sysmon".',
              ],
            },
            verification: {
              criteria: [
                'You can install Sysmon on a Windows system.',
                'You can verify that events are being logged in the Windows Event Viewer.',
              ],
              howToCheck: 'Install Sysmon, open the Event Viewer, and confirm Sysmon events are appearing under the specified log.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to configure the XML configuration file; Sysmon may not log the desired events.',
                whyItOccurs: 'Sysmon uses an XML configuration to define which events to monitor; without configuration, it may log only default events or none at all.',
                howToAvoid: 'Use the provided default configuration XML and customize it to monitor the desired event types.',
              },
              {
                mistake: 'Overlooking the need to restart the Windows Event Log service after installation; events may not appear immediately.',
                whyItOccurs: 'The Event Log service may need to be restarted or the system rebooted for Sysmon events to appear.',
                howToAvoid: 'Restart the Event Log service or reboot the system after Sysmon installation.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is Sysmon and how does it enhance Windows event logging?',
                'What are the main features of Sysmon?',
                'What are common mistakes during Sysmon installation?',
              ],
              answers: [
                'Sysmon is a Windows system service and device driver that provides detailed process creation, file modification, and network connection events.',
                'Main features include process creation monitoring, file creation/modification tracking, and network connection logging.',
                'Common mistakes include failing to configure the XML configuration file and overlooking the need to restart the Event Log service.',
              ],
            },
            notesPrompt: 'Document the Sysmon installation process, the XML configuration used, and the events observed in the Event Viewer. Note any custom configurations and the events monitored.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-03-07-02',
            title: 'Event Analysis and Correlation',
            moduleId: 'module-03-07-01',
            toolId: 'tool-03-07',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Analyze Sysmon events for security incidents.',
              'Correlate Sysmon events with other data sources (e.g., Wazuh, Elasticsearch).',
              'Identify suspicious patterns in process creation and network connections.',
            ],
            theory: 'Sysmon events provide detailed telemetry about Windows system activity, including process creation, file modifications, and network connections. Analyzing these events involves examining event fields, identifying suspicious patterns, and correlating with other data sources such as Wazuh alerts or Elasticsearch queries. Understanding event correlation is essential for identifying multi-step attacks and building incident timelines.',
            toolOverview: {
              whatItIs: 'Sysmon event analysis and correlation.',
              whyItExists: 'Provides the tools necessary to analyze detailed Windows event telemetry and correlate it with other security data. Essential for building incident timelines and identifying complex attacks.',
              problemsItSolves: ['Analyzing process creation events', 'Correlating events across data sources', 'Identifying suspicious patterns in network connections'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Event field examination', 'Correlation with other data sources', 'Pattern identification in process networks'],
              strengths: ['Detailed event telemetry', 'Integration with ELK/EFG stacks', 'Support for incident timeline building'],
              limitations: ['Event volume may be high; filtering is essential', 'Correlation accuracy depends on data model alignment', 'Requires understanding of event IDs and field structures'],
              professionalUse: 'Incident investigation, threat hunting, attack pattern identification, timeline building.',
              comparisonWithSimilar: 'Windows Event Viewer provides basic event viewing. Sysmon integrated with ELK/EFG provides comprehensive analysis and correlation capabilities.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Search Sysmon events',
                  description: 'Use the Windows Event Viewer or a connected ELK/EFG stack to search for Sysmon events, such as process creation events (Event ID 1).',
                  purpose: 'Learn to search Sysmon events.',
                },
                {
                  step: 2,
                  title: 'Correlate with Wazuh alerts',
                  description: 'Correlate the identified Sysmon events with Wazuh alerts to provide additional context for the incident.',
                  purpose: 'Learn to correlate events across data sources.',
                },
              ],
              expectedObservations: [
                'Sysmon events are searchable and display the event details.',
                'Correlation with Wazuh alerts provides additional context for the identified events.',
              ],
            },
            independentPractice: {
              task: 'Search for Sysmon Event ID 1 (process creation) and correlate the results with any matching Wazuh alerts, identifying any additional context for the process creation event.',
              hints: [
                'Use the Event Viewer search or a connected ELK/EFG stack to query Event ID 1.',
                'Use Wazuh to search for alerts that match the process name or user involved in the Sysmon event.',
              ],
            },
            verification: {
              criteria: [
                'You can search for Sysmon events.',
                'You can correlate Sysmon events with Wazuh alerts.',
              ],
              howToCheck: 'Search for a specific Sysmon Event ID and verify that correlation with Wazuh alerts provides additional context.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to filter events; searching the entire event log may return excessive results.',
                whyItOccurs: 'The Windows Event Log can contain vast amounts of data; unfiltered searches may return overwhelming results.',
                howToAvoid: 'Always use specific Event IDs, time ranges, or field filters to narrow the search.',
              },
              {
                mistake: 'Overlooking the need for data model alignment when correlating across platforms; field names may differ.',
                whyItOccurs: 'Different platforms (e.g., Sysmon, Wazuh) may use different field names for similar data, making correlation challenging without mapping.',
                howToAvoid: 'Define field mappings between platforms before attempting correlation, or use normalized event formats.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you analyze Sysmon events for security incidents?',
                'How do you correlate Sysmon events with other data sources?',
                'What are common Event IDs to monitor for incident investigation?',
              ],
              answers: [
                'Sysmon events are analyzed by examining event fields such as process name, command line, and hash values. Correlation with other data sources provides additional context.',
                'Correlation can be performed by matching field values (e.g., process name, user, IP address) across platforms, using defined data mappings.',
                'Common Event IDs to monitor include Event ID 1 (process creation), Event ID 3 (network connection), and Event ID 7 (file creation).',
              ],
            },
            notesPrompt: 'Document the Sysmon events searched, the correlation approach used, and any identified suspicious patterns. Note any field mapping challenges and the effectiveness of the correlation process.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-07-03',
            title: 'Rule Configuration and Custom Events',
            moduleId: 'module-03-07-01',
            toolId: 'tool-03-07',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Configure Sysmon custom event monitoring via XML rules.',
              'Create custom event monitoring for specific security scenarios.',
              'Verify custom events are being logged in the Windows Event Viewer.',
            ],
            theory: 'Sysmon uses an XML configuration file to define which events to monitor and how they are logged. Custom rules can be created to monitor specific security scenarios, such as tracking specific process behaviors, monitoring registry changes, or detecting specific network connections. Understanding XML rule configuration is essential for tailoring Sysmon to organizational needs.',
            toolOverview: {
              whatItIs: 'Sysmon XML rule configuration for custom event monitoring.',
              whyItExists: 'Allows security analysts to tailor Sysmon monitoring to specific organizational needs and threat models. Essential for focusing endpoint telemetry on the most relevant events.',
              problemsItSolves: ['Customizing event monitoring', 'Focusing on specific security scenarios', 'Reducing irrelevant event volume'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['XML-based rule configuration', 'Custom event field mapping', 'Event ID assignment'],
              strengths: ['Fine-grained control over monitored events', 'Ability to focus on specific threat models', 'Integration with existing security infrastructure'],
              limitations: ['XML configuration requires understanding of Sysmon event structure', 'Custom rules may require testing and validation', 'Modifying too many rules may impact system performance'],
              professionalUse: 'Tailoring endpoint telemetry, focusing on specific threat models, reducing irrelevant event volume.',
              comparisonWithSimilar: 'Group Policy and Windows Event Logging provide basic monitoring. Sysmon XML rules offer detailed, configurable event monitoring beyond default Windows capabilities.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create a custom XML rule',
                  description: 'Modify the Sysmon XML configuration to add a custom rule that monitors for specific registry changes or process behaviors.',
                  purpose: 'Learn to create a custom XML rule.',
                },
                {
                  step: 2,
                  title: 'Verify custom event logging',
                  description: 'Restart Sysmon and check the Windows Event Viewer to confirm the custom events are being logged.',
                  purpose: 'Learn to verify custom event logging.',
                },
              ],
              expectedObservations: [
                'The XML configuration is modified with the custom rule.',
                'After Sysmon restart, the custom events appear in the Windows Event Viewer.',
              ],
            },
            independentPractice: {
              task: 'Modify the Sysmon XML configuration to add a custom rule that monitors for the creation of specific suspicious processes (e.g., process names commonly associated with malware), then restart Sysmon and verify the events appear in the Event Viewer.',
              hints: [
                'Use the provided default XML as a base and add or modify rule elements as needed.',
                'After modifying the XML, restart the Sysmon service (restart-service sysmon) and check the Event Viewer.',
              ],
            },
            verification: {
              criteria: [
                'You can create a custom XML rule for Sysmon.',
                'You can verify that custom events are being logged in the Windows Event Viewer.',
              ],
              howToCheck: 'Modify the XML, restart Sysmon, and confirm the custom events appear in the Event Viewer.',
            },
            commonMistakes: [
              {
                mistake: 'Creating XML rules with syntax errors; Sysmon may fail to start or log events.',
                whyItOccurs: 'Sysmon XML configuration must be well-formed; errors can prevent the service from starting or logging.',
                howToAvoid: 'Validate the XML configuration using an XML validator or test incrementally by adding one rule at a time.',
              },
              {
                mistake: 'Over-customizing rules; may result in excessive event volume or missed events.',
                whyItOccurs: 'Too many custom rules or overly complex rules can impact Sysmon performance or create conflicts.',
                howToAvoid: 'Start with a few targeted rules and incrementally add more, testing after each addition.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you configure custom event monitoring in Sysmon?',
                'What are common scenarios for custom Sysmon rules?',
                'How do you validate XML configuration for Sysmon?',
              ],
              answers: [
                'Sysmon uses an XML configuration file with rule elements to define which events to monitor and how they are logged.',
                'Common scenarios include monitoring specific process behaviors, registry changes, and network connections tied to known malware.',
                'Validate the XML using an XML validator or restart Sysmon incrementally to identify configuration issues.',
              ],
            },
            notesPrompt: 'Document the XML rule configuration, the custom events being monitored, and the verification results. Note any syntax issues encountered and the incremental testing approach used.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-07-04',
            title: 'Incident Investigation with Sysmon',
            moduleId: 'module-03-07-01',
            toolId: 'tool-03-07',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Conduct incident investigation using Sysmon event telemetry.',
              'Build incident timelines using process creation and network connection events.',
              'Coordinate investigation findings with other SOC tools and teams.',
            ],
            theory: 'Sysmon provides comprehensive endpoint telemetry that is essential for incident investigation. By examining process creation events, network connections, and file modifications, analysts can build detailed incident timelines, identify the attack path, and coordinate findings with other SOC tools and teams. Understanding how to leverage Sysmon telemetry is essential for effective incident response and root cause analysis.',
            toolOverview: {
              whatItIs: 'Incident investigation using Sysmon event telemetry.',
              whyItExists: 'Provides the detailed endpoint telemetry necessary for building incident timelines and identifying the attack path. Essential for effective incident response and root cause analysis.',
              problemsItSolves: ['Building incident timelines from endpoint events', 'Identifying the attack path through event correlation', 'Coordinating findings with SOC tools and teams'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Process creation timeline building', 'Network connection analysis', 'File modification tracking', 'Integration with SOC tools'],
              strengths: ['Comprehensive endpoint telemetry', 'Detailed process and network event data', 'Support for root cause analysis'],
              limitations: ['Event volume may require filtering and correlation expertise', 'Investigation depth depends on available data and event coverage', 'Coordination with other tools may require data model alignment'],
              professionalUse: 'Incident response, root cause analysis, attack path identification, coordination with SOC teams.',
              comparisonWithSimilar: 'Windows Event Viewer provides basic event viewing. Sysmon integrated with SOC platforms provides comprehensive investigation capabilities.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Build an incident timeline',
                  description: 'Use Sysmon event telemetry (e.g., process creation Event ID 1, network connections Event ID 3) to build a timeline of the incident, identifying the sequence of suspicious events.',
                  purpose: 'Learn to build an incident timeline.',
                },
                {
                  step: 2,
                  title: 'Coordinate with SOC team',
                  description: 'Share the identified timeline and findings with the SOC team, integrating with ticketing systems or other coordination tools.',
                  purpose: 'Learn to coordinate investigation findings.',
                },
              ],
              expectedObservations: [
                'An incident timeline is built using Sysmon event data.',
                'The findings are shared with the SOC team and integrated with coordination tools.',
              ],
            },
            independentPractice: {
              task: 'Conduct a sample incident investigation using Sysmon events, build a timeline of the suspicious events, and prepare a summary of findings for the SOC team.',
              hints: [
                'Focus on key Event IDs such as Process Creation (1) and Network Connection (3).',
                'Identify the sequence of events and any correlated activity across the timeline.',
                'Prepare a summary document that can be shared with the SOC team via ticketing or communication tools.',
              ],
            },
            verification: {
              criteria: [
                'You can build an incident timeline using Sysmon event telemetry.',
                'You can prepare a summary of findings for coordination with the SOC team.',
              ],
              howToCheck: 'Conduct a sample investigation, build the timeline, and verify that the findings are ready for SOC team coordination.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to include sufficient event detail in the timeline; may result in incomplete investigation.',
                whyItOccurs: 'Focusing on too few events or omitting key details (e.g., process hashes, network destinations) can lead to an incomplete understanding of the incident.',
                howToAvoid: 'Include comprehensive event details such as process names, command lines, hash values, and network connection destinations in the timeline.',
              },
              {
                mistake: 'Failing to coordinate findings with the SOC team; investigation results may not be actionable.',
                whyItOccurs: 'Investigation documentation may lack the format or detail required for SOC team action, leading to missed follow-up.',
                howToAvoid: 'Prepare findings in a standardized format that aligns with SOC team workflows and ticketing systems.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you conduct an incident investigation using Sysmon events?',
                'What are the key Event IDs for building incident timelines?',
                'How do you coordinate investigation findings with a SOC team?',
              ],
              answers: [
                'Sysmon event telemetry (process creation, network connections, file modifications) is used to build detailed incident timelines. Findings are shared via standardized documentation and integrated with SOC tools.',
                'Key Event IDs include Process Creation (1), Network Connection (3), and File Creation (7).',
                'Findings are prepared in a standardized format and integrated with ticketing systems or communication tools used by the SOC team.',
              ],
            },
            notesPrompt: 'Document the incident timeline built from Sysmon events, the key findings, and the coordination approach with the SOC team. Note any challenges encountered and lessons learned about using Sysmon telemetry for incident investigation.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
        ],
      },
    ],
    order: 7,
  },
  {
    id: 'tool-03-08',
    name: 'Windows Event Viewer',
    description: 'Windows event log viewer. Inspect system, application, and security events on Windows systems.',
    domainId: 'domain-03',
    category: 'Endpoint',
    difficulty: 'Beginner',
    estimatedSessions: 3,
    modules: [
      {
        id: 'module-03-08-01',
        title: 'Windows Event Viewer Fundamentals',
        description: 'Introduction to Windows Event Viewer and basic inspection.',
        lessons: [
          {
            id: 'lesson-03-08-01',
            title: 'Windows Event Viewer Fundamentals',
            moduleId: 'module-03-08-01',
            toolId: 'tool-03-08',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Familiarize yourself with the Windows Event Viewer interface.',
              'Understand the different Windows log types (Application, Security, System).',
              'Perform basic event inspection and filtering.',
            ],
            theory: 'Windows Event Viewer is a built-in Windows tool for inspecting system, application, and security events. It provides a graphical interface for viewing event logs, which record hardware, software, and system events. Understanding the different log types and how to navigate the interface is essential for basic event inspection and troubleshooting.',
            toolOverview: {
              whatItIs: 'Windows Event Viewer is a built-in Windows tool for inspecting event logs.',
              whyItExists: 'Provides a graphical interface for viewing Windows event logs, essential for basic event inspection and troubleshooting. Available on all Windows systems without additional software.',
              problemsItSolves: ['Viewing system events', 'Inspecting application errors', 'Reviewing security events'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Event Viewer console', 'Three primary logs (Application, Security, System)', 'Filtering and search', 'Custom views'],
              strengths: ['Built into Windows (no installation required)', 'Simple interface for basic event inspection', 'Available on all Windows systems'],
              limitations: ['Limited advanced filtering compared to SIEM tools', 'May not capture detailed event fields without external tools', 'Performance may be impacted on very large logs'],
              professionalUse: 'Basic event inspection, troubleshooting, security event review, system diagnostics.',
              comparisonWithSimilar: 'SIEM tools like Wazuh, Elastic Security, and Splunk provide more advanced event analysis. Windows Event Viewer is the most convenient starting point for basic event inspection.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Open Windows Event Viewer',
                  description: 'Press Win+R, type `eventvwr`, and press Enter to open the Event Viewer.',
                  purpose: 'Learn to open the Event Viewer.',
                },
                {
                  step: 2,
                  title: 'Select the Security log',
                  description: 'In the Event Viewer console, select the "Security" log to view security-related events.',
                  purpose: 'Learn to select the Security log.',
                },
              ],
              expectedObservations: [
                'The Event Viewer opens and displays the console tree.',
                'The Security log is selected and event entries are displayed.',
              ],
            },
            independentPractice: {
              task: 'Open Windows Event Viewer (Win+R, type eventvwr) and select the Security log to view security-related events.',
              hints: [
                'Use the Run dialog (Win+R) to quickly open Event Viewer.',
                'The Security log contains events such as login attempts and policy changes.',
              ],
            },
            verification: {
              criteria: [
                'You can open Windows Event Viewer.',
                'You can select and view the Security log.',
              ],
              howToCheck: 'Open Event Viewer, select the Security log, and verify events are displayed.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to run Event Viewer as administrator; some logs may not be accessible.',
                whyItOccurs: 'Some event logs require administrative privileges to view.',
                howToAvoid: 'Always run Event Viewer with administrator privileges when accessing restricted logs.',
              },
              {
                mistake: 'Overlooking the need to filter by event ID; the Security log may contain numerous events.',
                whyItOccurs: 'The Security log can contain a large volume of events, making it difficult to find specific events without filtering.',
                howToAvoid: 'Use the "Filter Current Log" feature to narrow results by event ID, source, or time range.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you open Windows Event Viewer?',
                'What are the three primary log types in Event Viewer?',
                'How do you filter events in the Security log?',
              ],
              answers: [
                'Press Win+R, type `eventvwr`, and press Enter.',
                'The three primary logs are Application, Security, and System.',
                'Use the "Filter Current Log" feature to narrow results by event ID, source, or time range.',
              ],
            },
            notesPrompt: 'Document the Event Viewer interface, the log types observed, and any events of interest. Note any filtering techniques used and the most common event IDs encountered.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-03-08-02',
            title: 'Security Event Inspection',
            moduleId: 'module-03-08-01',
            toolId: 'tool-03-08',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Inspect security events for common authentication and authorization issues.',
              'Identify common security event IDs (e.g., 4624 for successful login, 4625 for failed login).',
              'Describe the significance of key security event attributes.',
            ],
            theory: 'The Windows Security log contains events related to authentication, authorization, and system security. Key event IDs such as 4624 (successful login) and 4625 (failed login) provide insight into access attempts. Understanding these events is essential for identifying potential security issues such as brute-force attacks or unauthorized access.',
            toolOverview: {
              whatItIs: 'Security event inspection in Windows Event Viewer.',
              whyItExists: 'Provides visibility into authentication and authorization events, essential for identifying potential security issues such as brute-force attacks or unauthorized access.',
              problemsItSolves: ['Identifying failed login attempts', 'Detecting unusual authentication patterns', 'Reviewing security event attributes'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Event ID filtering', 'Event detail inspection', 'Time range filtering'],
              strengths: ['Built-in Windows tool for security event review', 'Provides key event IDs for common security scenarios', 'No additional software required'],
              limitations: ['May not provide deep analysis of event correlations', 'Limited search capabilities compared to SIEM tools', 'Requires familiarity with Windows event structure'],
              professionalUse: 'Security event review, identifying authentication issues, brute-force attack detection, compliance checking.',
              comparisonWithSimilar: 'SIEM tools like Wazuh, Elastic Security, and Splunk provide more comprehensive security event analysis. Windows Event Viewer is the most convenient starting point for basic security event inspection.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Filter for a specific Event ID',
                  description: 'Use the "Filter Current Log" feature to filter the Security log for Event ID 4624 (successful login) or 4625 (failed login).',
                  purpose: 'Learn to filter for specific Event IDs.',
                },
                {
                  step: 2,
                  title: 'Inspect event details',
                  description: 'Select a specific event and inspect the details, including the user account, source network address, and event time.',
                  purpose: 'Learn to inspect event details.',
                },
              ],
              expectedObservations: [
                'The Security log is filtered for the specified Event ID.',
                'The event details include the user account, source network address, and event time.',
              ],
            },
            independentPractice: {
              task: 'Filter the Security log for Event ID 4625 (failed login attempts) and inspect the details of the first few events to identify the user account and source network address.',
              hints: [
                'Use the "Filter Current Log" dialog and enter the Event ID (e.g., 4625).',
                'Select an event and view the "General" and "Details" tabs for event attributes.',
              ],
            },
            verification: {
              criteria: [
                'You can filter the Security log for a specific Event ID.',
                'You can inspect event details including user account and source network address.',
              ],
              howToCheck: 'Filter the Security log for Event ID 4625 and inspect the event details to verify the correct approach.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to specify a time range; may inspect events from an undesired period.',
                whyItOccurs: 'Without a time range filter, the inspection may include events from a wide time period.',
                howToAvoid: 'Always specify a time range when filtering for specific events.',
              },
              {
                mistake: 'Overlooking the source network address field; it is critical for identifying the origin of login attempts.',
                whyItOccurs: 'The source network address is key to determining whether a login attempt is local or remote, and from where.',
                howToAvoid: 'Make a habit of checking the source network address on every security event inspection.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is Event ID 4624 and 4625?',
                'What information does the source network address provide?',
                'How do you filter for specific Event IDs in Event Viewer?',
              ],
              answers: [
                'Event ID 4624 represents a successful login, while 4625 represents a failed login attempt.',
                'The source network address provides the IP address of the system from which the login attempt originated, critical for determining if the attempt is local or remote.',
                'Use the "Filter Current Log" feature and enter the desired Event ID to filter the Security log.',
              ],
            },
            notesPrompt: 'Document the security events inspected, the Event IDs observed, and any findings related to authentication or authorization. Note any unusual patterns or events of interest.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-03-08-03',
            title: 'System and Application Events',
            moduleId: 'module-03-08-01',
            toolId: 'tool-03-08',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Inspect system and application events for troubleshooting and diagnostics.',
              'Identify common system event sources and application error events.',
              'Describe the significance of key system event attributes for troubleshooting.',
            ],
            theory: 'The Windows System and Application logs contain events related to system operations and application behavior. System events include hardware changes, service state changes, and other operational events. Application events include crashes, errors, and warnings from installed software. Understanding these events is essential for troubleshooting and diagnostics.',
            toolOverview: {
              whatItIs: 'System and application event inspection in Windows Event Viewer.',
              whyItExists: 'Provides visibility into system operations and application behavior, essential for troubleshooting and diagnostics.',
              problemsItSolves: ['Identifying system hardware events', 'Diagnosing application crashes and errors', 'Reviewing operational events'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Application log filtering', 'System log filtering', 'Event detail inspection', 'Custom views'],
              strengths: ['Built-in Windows tool for system and application event review', 'Provides insight into system and application behavior', 'No additional software required'],
              limitations: ['May not provide deep analysis of event correlations', 'Limited search capabilities compared to SIEM tools', 'Event sources and IDs may vary between Windows versions'],
              professionalUse: 'System troubleshooting, application diagnostics, operational event review, system health assessment.',
              comparisonWithSimilar: 'Monitoring tools like Sysmon, ELK Stack, and Splunk provide more advanced system and application event analysis. Windows Event Viewer is the most convenient starting point for basic event inspection.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Select the System log',
                  description: 'In the Event Viewer console, select the "System" log to view system-related events.',
                  purpose: 'Learn to select the System log.',
                },
                {
                  step: 2,
                  title: 'Inspect a system event',
                  description: 'Select a system event and inspect the details, including the event source, event ID, and description.',
                  purpose: 'Learn to inspect a system event.',
                },
              ],
              expectedObservations: [
                'The System log is selected and system-related events are displayed.',
                'The event details include the source, event ID, and description.',
              ],
            },
            independentPractice: {
              task: 'Select the System log in Event Viewer and inspect a system event, identifying the event source, event ID, and description.',
              hints: [
                'The System log contains events such as service start/stop, hardware changes, and other operational events.',
                'Use the "Filter Current Log" feature to narrow results if needed.',
              ],
            },
            verification: {
              criteria: [
                'You can select and view the System log.',
                'You can inspect a system event and identify the source, event ID, and description.',
              ],
              howToCheck: 'Select the System log and inspect a system event to verify the correct approach.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to check the event source; different sources may provide different types of information.',
                whyItOccurs: 'The event source identifies the component that generated the event (e.g., Service Control Manager, kernel), which is essential for targeted troubleshooting.',
                howToAvoid: 'Always check the event source when inspecting system events to understand which component generated the event.',
              },
              {
                mistake: 'Overlooking the description field; it often contains detailed information about the event and recommended actions.',
                whyItOccurs: 'The description field may provide context, error details, or suggested resolution steps that are essential for troubleshooting.',
                howToAvoid: 'Always read the description field when inspecting system or application events.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What types of events are in the System log?',
                'What is the importance of the event source field?',
                'Why is the description field important in event inspection?',
              ],
              answers: [
                'The System log contains events such as service start/stop, hardware changes, and other operational events.',
                'The event source identifies the component that generated the event, which is essential for targeted troubleshooting.',
                'The description field may provide context, error details, or suggested resolution steps that are essential for troubleshooting.',
              ],
            },
            notesPrompt: 'Document the system events inspected, the event sources observed, and any findings related to system operations or application diagnostics. Note any common event sources and the description details encountered.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
        ],
      },
    ],
    order: 8,
  },
  {
    id: 'tool-03-09',
    name: 'osquery',
    description: 'SQL-based endpoint visibility. Query operating system as a database for security monitoring and detection.',
    domainId: 'domain-03',
    category: 'Endpoint',
    color: '#06b6d4',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [
      {
        id: 'module-03-09-01',
        title: 'osquery Fundamentals',
        description: 'Introduction to osquery and basic setup.',
        lessons: [
          {
            id: 'lesson-03-09-01',
            title: 'osquery Fundamentals',
            moduleId: 'module-03-09-01',
            toolId: 'tool-03-09',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Familiarize yourself with the osquery interface and configuration.',
              'Understand the role of osquery in endpoint visibility and security monitoring.',
              'Perform basic installation and configuration of osquery.',
            ],
            theory: 'osquery is an open-source tool that allows you to query the operating system using SQL. It treats the OS as a relational database, enabling you to query running processes, loaded kernel modules, browser extensions, network interfaces, and more. This SQL-based approach makes it accessible to analysts familiar with SQL while providing powerful endpoint visibility for security monitoring and detection.',
            toolOverview: {
              whatItIs: 'osquery is an open-source tool that allows querying the operating system using SQL.',
              whyItExists: 'Provides SQL-based endpoint visibility for security monitoring and detection. Essential for organizations seeking a flexible, queryable endpoint telemetry solution.',
              problemsItSolves: ['Querying running processes and services', 'Inspecting kernel modules and browser extensions', 'Monitoring network interfaces and DNS configuration'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['SQL-based queries', 'Cross-platform (Linux, macOS, Windows)', 'Real-time and scheduled queries'],
              strengths: ['SQL familiarity for rapid adoption', 'Cross-platform support', 'Real-time system visibility'],
              limitations: ['May require agent deployment on endpoints', 'Query performance depends on system load', 'Some detailed system information may require elevated privileges'],
              professionalUse: 'Endpoint visibility, security monitoring, threat hunting, compliance checking.',
              comparisonWithSimilar: 'Sysmon, Wazuh agents, and commercial EDR solutions provide similar capabilities. osquery offers a SQL-based approach that is particularly accessible for analysts with SQL experience.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Install osquery',
                  description: 'Download and install osquery, verifying the installation by checking the version.',
                  purpose: 'Learn to install osquery.',
                },
                {
                  step: 2,
                  title: 'Run a basic query',
                  description: 'Use the osqueryi interactive shell to run a basic query, such as `SELECT * FROM processes`.',
                  purpose: 'Learn to run a basic query.',
                },
              ],
              expectedObservations: [
                'osquery is installed and the version can be displayed.',
                'The basic query returns process information from the system.',
              ],
            },
            independentPractice: {
              task: 'Install osquery and run a basic query to list running processes (e.g., `SELECT * FROM processes`).',
              hints: [
                'Use the osqueryi shell for interactive querying.',
                'Start with simple queries like `SELECT * FROM processes` before attempting more complex queries.',
              ],
            },
            verification: {
              criteria: [
                'You can install osquery on a system.',
                'You can run a basic SQL query to retrieve system information.',
              ],
              howToCheck: 'Install osquery, open osqueryi, and run a basic query to verify correct operation.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to ensure proper permissions; some queries may require elevated privileges.',
                whyItOccurs: 'Certain system queries (e.g., kernel modules, protected processes) may require administrator or system privileges.',
                howToAvoid: 'Run osquery with appropriate privileges, or configure the tool to handle permission requests gracefully.',
              },
              {
                mistake: 'Overlooking the need for the osquery extension packs; some useful queries depend on additional extensions.',
                whyItOccurs: 'Extension packs provide additional tables and queries for specific use cases (e.g., browser security, Kubernetes).',
                howToAvoid: 'Check the osquery extension packs page and install relevant extensions for your use case.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is osquery and how does it work?',
                'What are the main features of osquery?',
                'What are common mistakes during osquery installation?',
              ],
              answers: [
                'osquery is an open-source tool that allows querying the operating system using SQL, treating the OS as a relational database.',
                'Main features include SQL-based queries, cross-platform support, and real-time and scheduled queries.',
                'Common mistakes include failing to ensure proper permissions and overlooking the need for extension packs.',
              ],
            },
            notesPrompt: 'Document the osquery installation, the basic query executed, and the system information retrieved. Note any permission issues and the extension packs installed.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-03-09-02',
            title: 'Endpoint Visibility with SQL Queries',
            moduleId: 'module-03-09-01',
            toolId: 'tool-03-09',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Construct SQL queries for endpoint visibility in osquery.',
              'Use osquery to query running processes, kernel modules, and network configuration.',
              'Build saved queries for recurring security monitoring.',
            ],
            theory: 'osquery provides a rich set of tables for querying endpoint system information. Key tables include `processes`, `kernel_modules`, `network_interfaces`, and `dns_configuration`. Constructing SQL queries against these tables enables security analysts to gain visibility into endpoint state, identify suspicious artifacts, and monitor for security-relevant changes.',
            toolOverview: {
              whatItIs: 'SQL queries for endpoint visibility in osquery.',
              whyItExists: 'Provides a SQL-based interface for querying endpoint system information. Essential for security analysts who need to quickly query system state and identify security-relevant artifacts.',
              problemsItSolves: ['Identifying running processes and suspicious artifacts', 'Inspecting kernel modules for rootkits', 'Monitoring network configuration changes'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Key system tables (processes, kernel_modules, network_interfaces)', 'SQL-based query language', 'Real-time and scheduled query support'],
              strengths: ['SQL familiarity for rapid adoption', 'Cross-platform consistency', 'Rich set of system tables'],
              limitations: ['Query performance may vary based on system load', 'Some tables may require elevated privileges', 'Limited real-time alerting compared to dedicated EDR solutions'],
              professionalUse: 'Endpoint visibility, threat hunting, artifact identification, compliance checking.',
              comparisonWithSimilar: 'Sysmon, Wazuh agents, and commercial EDR solutions provide similar capabilities. osquery offers a SQL-based approach that is particularly accessible for analysts with SQL experience.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Query running processes',
                  description: 'Use osqueryi to query the `processes` table and list all running processes on the system.',
                  purpose: 'Learn to query running processes.',
                },
                {
                  step: 2,
                  title: 'Query kernel modules',
                  description: 'Use osqueryi to query the `kernel_modules` table and inspect loaded kernel modules.',
                  purpose: 'Learn to query kernel modules.',
                },
              ],
              expectedObservations: [
                'The `processes` table returns a list of running processes.',
                'The `kernel_modules` table returns loaded kernel modules.',
              ],
            },
            independentPractice: {
              task: 'Query the `processes` table to list running processes and the `kernel_modules` table to inspect loaded kernel modules, identifying any suspicious entries.',
              hints: [
                'Start with `SELECT * FROM processes` and `SELECT * FROM kernel_modules`.',
                'Look for unusual process names or kernel modules that are not typically present.',
              ],
            },
            verification: {
              criteria: [
                'You can query the `processes` table and retrieve running process information.',
                'You can query the `kernel_modules` table and retrieve loaded kernel module information.',
              ],
              howToCheck: 'Run osqueryi queries against the `processes` and `kernel_modules` tables, and verify the results display correct system information.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to filter queries; returning excessive data may impact performance.',
                whyItOccurs: 'Queries without filters may return large result sets, especially on systems with many running processes or kernel modules.',
                howToAvoid: 'Use WHERE clauses to filter results, such as `WHERE name LIKE \'%malicious%\'`.',
              },
              {
                mistake: 'Overlooking the need for elevated privileges; some queries may fail without admin rights.',
                whyItOccurs: 'Certain system tables (e.g., kernel_modules) may require administrator or system privileges to query.',
                howToAvoid: 'Run osquery with appropriate privileges, or configure the tool to handle permission requests gracefully.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What are the key osquery tables for endpoint visibility?',
                'How do you query running processes in osquery?',
                'What are common pitfalls when querying kernel modules?',
              ],
              answers: [
                'Key tables include `processes`, `kernel_modules`, `network_interfaces`, and `dns_configuration`.',
                'Use `SELECT * FROM processes` to list running processes.',
                'Querying kernel modules may require elevated privileges; without them, the query may return limited or no results.',
              ],
            },
            notesPrompt: 'Document the queries executed, the system information retrieved, and any suspicious artifacts identified. Note any privilege requirements and the filtering approach used.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-09-03',
            title: 'Security Monitoring with osquery',
            moduleId: 'module-03-09-01',
            toolId: 'tool-03-09',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use osquery for security monitoring and detection.',
              'Query for suspicious indicators such as modified system files, unauthorized processes, and network anomalies.',
              'Set up scheduled queries for continuous security monitoring.',
            ],
            theory: 'osquery can be used for continuous security monitoring by running scheduled queries that detect suspicious indicators such as modified system files, unauthorized processes, and network anomalies. The ability to schedule queries enables continuous monitoring and alerting when specific conditions are met, making it a valuable tool for ongoing security operations.',
            toolOverview: {
              whatItIs: 'Security monitoring with osquery scheduled queries.',
              whyItExists: 'Provides continuous security monitoring through scheduled SQL queries. Essential for ongoing security operations and automated alerting when specific indicators are detected.',
              problemsItSolves: ['Continuous monitoring for suspicious indicators', 'Automated alerting on detected anomalies', 'Scheduled query support for ongoing operations'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Scheduled queries', 'Alert integration', 'Real-time query support'],
              strengths: ['Continuous monitoring capability', 'SQL-based condition detection', 'Alert integration for automated response'],
              limitations: ['May generate excessive alerts if not properly tuned', 'Alert fatigue may result from poorly configured scheduled queries', 'Limited correlation capabilities compared to SIEM platforms'],
              professionalUse: 'Continuous security monitoring, automated alerting, threat detection, compliance checking.',
              comparisonWithSimilar: 'EDR solutions, SIEM alerting rules, and commercial monitoring tools provide similar capabilities. osquery offers SQL-based scheduled querying within an open-source framework.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Set up a scheduled query',
                  description: 'Configure a scheduled osquery query to detect modified system files (e.g., querying the `file` table with specific criteria).',
                  purpose: 'Learn to set up a scheduled query.',
                },
                {
                  step: 2,
                  title: 'Verify alert generation',
                  description: 'Trigger the scheduled query and verify that an alert is generated when the detection condition is met.',
                  purpose: 'Learn to verify alert generation.',
                },
              ],
              expectedObservations: [
                'The scheduled query is configured and runs at the specified interval.',
                'An alert is generated when the detection condition is met.',
              ],
            },
            independentPractice: {
              task: 'Set up a scheduled query to detect modified system files and verify that an alert is generated when the detection condition is met.',
              hints: [
                'Use the osquery configuration to set up a scheduled query, specifying the query, interval, and alert conditions.',
                'Refer to the osquery documentation for setting up scheduled queries and alert integration.',
              ],
            },
            verification: {
              criteria: [
                'You can set up a scheduled query in osquery.',
                'You can verify that an alert is generated when the detection condition is met.',
              ],
              howToCheck: 'Configure a scheduled query and trigger it (or wait for the scheduled interval) to verify alert generation.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to tune scheduled query conditions; may produce excessive alerts.',
                whyItOccurs: 'Overly broad or frequently triggered conditions can lead to alert fatigue and overwhelming analysts.',
                howToAvoid: 'Start with conservative conditions and tune based on observed activity and false positive rates.',
              },
              {
                mistake: 'Overlooking the need for alert integration; scheduled queries may run without notifying the team.',
                whyItOccurs: 'osquery scheduled queries can run silently without integrated alerting, meaning the team may not be notified of detected anomalies.',
                howToAvoid: 'Configure alert integration (e.g., webhook, email) when setting up scheduled queries to ensure the team is notified.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you set up security monitoring with osquery scheduled queries?',
                'What are common indicators for scheduled osquery queries?',
                'How do you integrate alerts with scheduled queries?',
              ],
              answers: [
                'Scheduled queries run at specified intervals and can trigger alerts when detection conditions are met.',
                'Common indicators include modified system files, unauthorized processes, and network anomalies.',
                'Alert integration can be configured via webhooks, email, or integration with SOAR platforms.',
              ],
            },
            notesPrompt: 'Document the scheduled query configuration, the detection conditions, and the alert generation results. Note any tuning adjustments made to reduce false positives and the alert integration approach used.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-03-09-04',
            title: 'osquery Extension Packs',
            moduleId: 'module-03-09-01',
            toolId: 'tool-03-09',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Install and use osquery extension packs for enhanced visibility.',
              'Use extension packs to query browser security, Kubernetes, and other specialized domains.',
              'Evaluate which extension packs are relevant for your security monitoring needs.',
            ],
            theory: 'osquery extension packs provide additional tables and queries for specific use cases, such as browser security, Kubernetes monitoring, and Active Directory querying. These packs extend the baseline osquery installation to cover specialized areas of interest, enabling more comprehensive security monitoring across diverse environments.',
            toolOverview: {
              whatItIs: 'osquery extension packs for enhanced visibility.',
              whyItExists: 'Provides additional tables and queries for specific use cases, extending the baseline osquery installation to cover specialized areas of interest. Essential for comprehensive security monitoring across diverse environments.',
              problemsItSolves: ['Enhancing browser security monitoring', 'Kubernetes cluster visibility', 'Active Directory domain querying'],
              domainBelongsTo: 'SOC & Blue Team',
              majorFeatures: ['Extension pack installation', 'Additional system tables', 'Specialized queries for specific domains'],
              strengths: ['Extends baseline functionality for specialized use cases', 'Community-supported packs for common scenarios', 'Easy installation via pack manager'],
              limitations: ['May require additional setup and configuration', 'Some packs may not be compatible with all osquery versions', 'Performance impact depending on the number of enabled packs'],
              professionalUse: 'Comprehensive security monitoring across diverse environments, specialized domain querying, enhanced threat detection.',
              comparisonWithSimilar: 'Commercial EDR solutions provide similar specialized monitoring. osquery extension packs offer a cost-effective open-source approach to extending endpoint visibility.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Install an extension pack',
                  description: 'Use the osquery pack manager to install a relevant extension pack (e.g., browser security or Kubernetes).',
                  purpose: 'Learn to install an extension pack.',
                },
                {
                  step: 2,
                  title: 'Query the new tables',
                  description: 'Use osqueryi to query the new tables provided by the extension pack, such as browser extension versions or Kubernetes resource status.',
                  purpose: 'Learn to query extension pack tables.',
                },
              ],
              expectedObservations: [
                'The extension pack is installed and the new tables are available.',
                'The queries against the new tables return the expected data.',
              ],
            },
            independentPractice: {
              task: 'Install a relevant osquery extension pack (e.g., for browser security) and query the new tables to retrieve browser extension versions and status.',
              hints: [
                'Use the osquery pack manager to install the desired extension pack.',
                'Use osqueryi to query the new tables, such as `SELECT * FROM browser_extensions`.',
              ],
            },
            verification: {
              criteria: [
                'You can install an osquery extension pack.',
                'You can query the new tables provided by the extension pack.',
              ],
              howToCheck: 'Install an extension pack and run queries against the new tables to verify the correct approach.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to check compatibility; some extension packs may not be compatible with the installed osquery version.',
                whyItOccurs: 'Extension packs are version-specific; using an incompatible pack may result in errors or failed installations.',
                howToAvoid: 'Always check the extension pack version compatibility with the installed osquery version before installation.',
              },
              {
                mistake: 'Overloading the system with too many extension packs; may impact osquery performance.',
                whyItOccurs: 'Enabling too many extension packs can increase query times and system resource usage.',
                howToAvoid: 'Install only the extension packs relevant to your security monitoring needs and regularly review enabled packs.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What are osquery extension packs and how do they enhance visibility?',
                'How do you install and use extension packs?',
                'What are common extension packs for security monitoring?',
              ],
              answers: [
                'Extension packs provide additional tables and queries for specific use cases, such as browser security, Kubernetes, and Active Directory.',
                'Use the osquery pack manager to install extension packs, then query the new tables using osqueryi.',
                'Common security-related extension packs include browser security, Kubernetes monitoring, and Active Directory querying.',
              ],
            },
            notesPrompt: 'Document the extension pack installed, the new tables available, and the queries executed. Note any compatibility issues and the performance impact of enabling the pack.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
        ],
      },
    ],
    order: 9,
  },
  {
    id: 'tool-03-10',
    name: 'MITRE ATT&CK',
    description: 'Knowledge base of adversary tactics and techniques. Map detected activities, understand threat actor behavior, and guide detection and response.',
    domainId: 'domain-03',
    category: 'Framework',
    difficulty: 'Intermediate',
    estimatedSessions: 7,
    modules: [],
    order: 10,
  },
]

// Continue with other domains...
// (For brevity, I'll create abbreviated tool data - full curricula will be in later phases)

// Domain 04 Tools
domain04.tools = [
  {
    id: 'tool-04-01',
    name: 'Browser Developer Tools',
    description: 'Built-in web development and debugging tools. Inspect elements, debug JavaScript, analyze network requests, and examine storage.',
    domainId: 'domain-04',
    category: 'Development',
    color: '#3b82f6',
    difficulty: 'Beginner',
    estimatedSessions: 5,
    modules: [
      {
        id: 'module-04-01-01',
        title: 'Web Application Architecture',
        description: 'Introduction to web application architecture and developer tools.',
        lessons: [
          {
            id: 'lesson-04-01-01',
            title: 'Web Application Architecture',
            moduleId: 'module-04-01-01',
            toolId: 'tool-04-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Understand the basics of web application architecture.',
              'Identify the client-side and server-side components.',
              'Use Browser Developer Tools to inspect the application.',
            ],
            theory: 'Web applications follow a client-server model. The client (browser) renders the user interface and makes requests to the server, which processes business logic and returns data. Browser Developer Tools provide a suite of web development and debugging tools built directly into the browser, essential for inspecting, debugging, and analyzing web applications.',
            toolOverview: {
              whatItIs: 'Browser Developer Tools are built-in web development and debugging tools available in all modern browsers.',
              whyItExists: 'Provides developers and security professionals with a convenient, always-available suite of tools for inspecting, debugging, and testing web applications without requiring external software.',
              problemsItSolves: ['Debugging web applications', 'Inspecting DOM and CSS', 'Analyzing network requests', 'JavaScript debugging'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Element inspection', 'DOM and CSS editing', 'Network request analysis', 'JavaScript debugging', 'Console and storage inspection'],
              strengths: ['Always available (no installation required)', 'Tightly integrated with the browser', 'Real-time inspection and editing'],
              limitations: ['Features vary between browsers', 'May not include all advanced features of external tools', 'Can be overwhelming due to the number of panels'],
              professionalUse: 'Web development, security analysis, debugging, performance optimization, vulnerability research.',
              comparisonWithSimilar: 'External tools like Chrome DevTools extensions, Firefox Developer Tools, and WebDriver provide similar capabilities. Browser Developer Tools are the most convenient starting point.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Open Developer Tools',
                  description: 'In Chrome or Edge, press F12 or Ctrl+Shift+I (Windows) / Cmd+Option+I (macOS) to open Developer Tools.',
                  purpose: 'Learn to open the tools.',
                },
                {
                  step: 2,
                  title: 'Inspect the DOM',
                  description: 'Use the Elements panel to inspect the HTML structure of the page, select an element, and view its computed styles.',
                  purpose: 'Learn to inspect the DOM.',
                },
                {
                  step: 3,
                  title: 'Analyze network requests',
                  description: 'Use the Network panel to load the page and observe the requests, including method, URL, and status code.',
                  purpose: 'Learn to analyze network requests.',
                },
              ],
              expectedObservations: [
                'Developer Tools open in a separate panel or window.',
                'The Elements panel shows the HTML structure and allows editing.',
                'The Network panel lists all requests made by the page, with details for each.',
              ],
            },
            independentPractice: {
              task: 'Open Developer Tools (F12), navigate to the Elements panel, inspect the page\'s HTML structure, and then switch to the Network panel and reload the page to observe the requests.',
              hints: [
                'F12 or Ctrl+Shift+I (Windows) / Cmd+Option+I (macOS) opens the tools.',
                'The Elements panel is the default tab.',
                'The Network panel shows requests after the page finishes loading.',
              ],
            },
            verification: {
              criteria: [
                'You can open Developer Tools.',
                'You can inspect the DOM and view network requests.',
              ],
              howToCheck: 'Open DevTools, inspect an element, and view the Network panel after reloading the page.',
            },
            commonMistakes: [
              {
                mistake: 'Confusing the various panels; DevTools has many tabs (Elements, Console, Sources, Network, Performance, etc.).',
                whyItOccurs: 'The number of panels can be overwhelming for new users.',
                howToAvoid: 'Start with the Elements and Network panels, which are the most commonly used for security analysis.',
              },
              {
                mistake: 'Forgetting that DevTools must be opened on the target page; reloading after opening ensures the Network panel captures the request.',
                whyItOccurs: 'The Network panel only captures requests made after it is opened.',
                howToAvoid: 'Always reload the page after opening DevTools to capture the full request list.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you open Browser Developer Tools?',
                'What can you do with the Elements panel?',
                'What information does the Network panel provide?',
              ],
              answers: [
                'Press F12 or Ctrl+Shift+I (Windows) / Cmd+Option+I (macOS).',
                'Inspect HTML structure, edit DOM and CSS, view computed styles.',
                'Shows all network requests made by the page, including method, URL, status code, and response headers.',
              ],
            },
            notesPrompt: 'Document the key panels and features you use. Note any browser-specific differences and the most useful tools for your workflow.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-04-01-02',
            title: 'HTTP Request and Response Analysis',
            moduleId: 'module-04-01-01',
            toolId: 'tool-04-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Analyze HTTP requests and responses using Developer Tools.',
              'Understand request methods, status codes, and headers.',
              'Identify security-relevant headers and configurations.',
            ],
            theory: 'HTTP (Hypertext Transfer Protocol) is the foundation of data communication for the World Wide Web. Requests include methods (GET, POST, etc.), URLs, and headers. Responses include status codes (200, 404, 500, etc.) and headers. Understanding the structure of HTTP transactions is essential for web security analysis, as misconfigurations or missing security headers can lead to vulnerabilities.',
            toolOverview: {
              whatItIs: 'HTTP request and response analysis in Browser Developer Tools.',
              whyItExists: 'Essential for web security analysis, debugging, and performance optimization. Understanding HTTP transactions helps identify vulnerabilities such as missing security headers or insecure transmission.',
              problemsItSolves: ['Identifying missing security headers', 'Analyzing request/response patterns', 'Debugging web application communication'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Request and response view', 'Header inspection', 'Status code display', 'Payload analysis'],
              strengths: ['Real-time inspection', 'Integrated with the browsing context', 'No external software required'],
              limitations: ['HTTPS content is encrypted and may be obscured', 'May not display all proxy or intermediary headers'],
              professionalUse: 'Web security analysis, vulnerability research, debugging, performance optimization.',
              comparisonWithSimilar: 'External tools like Fiddler or Wireshark provide similar capabilities at the network level. Browser Developer Tools offer application-level HTTP analysis with the convenience of being built into the browser.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Open the Network panel and reload the page',
                  description: 'In Developer Tools, go to the Network panel and reload the page to capture all requests.',
                  purpose: 'Learn to capture HTTP traffic.',
                },
                {
                  step: 2,
                  title: 'Select a request and view details',
                  description: 'Click on a request to view its details, including the method (GET/POST), headers, and response status code.',
                  purpose: 'Learn to view request details.',
                },
              ],
              expectedObservations: [
                'The Network panel captures all requests made by the page.',
                'Selecting a request shows the method, headers, and status code.',
              ],
            },
            independentPractice: {
              task: 'Open Developer Tools, go to the Network panel, reload the page, click on the first request (usually the main document), and view the request method, headers, and status code.',
              hints: [
                'Reload the page after opening DevTools to capture requests.',
                'The first request is typically the HTML document itself.',
              ],
            },
            verification: {
              criteria: [
                'You can capture and view HTTP requests and responses.',
                'You can identify the request method, status code, and key headers.',
              ],
              howToCheck: 'Open DevTools, go to Network, reload the page, and select a request to view its details.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting to enable "Preserve Log" if you want to keep requests across navigations.',
                whyItOccurs: 'By default, the Network panel clears when you navigate to a new page.',
                howToAvoid: 'Click the "Preserve Log" toggle (circle icon) in the Network panel to keep requests across navigations.',
              },
              {
                mistake: 'Overlooking security-relevant headers like Content-Security-Policy, X-Frame-Options, or Strict-Transport-Security.',
                whyItOccurs: 'These headers are often scrolled past or hidden in the headers view.',
                howToAvoid: 'Use the filter bar to search for specific header names, and make a habit of checking for security headers on every analysis.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What are the common HTTP request methods?',
                'What do the status codes 200, 404, and 500 mean?',
                'What are some important security headers?',
              ],
              answers: [
                'Common methods: GET, POST, PUT, DELETE, HEAD, OPTIONS.',
                '200 = OK, 404 = Not Found, 500 = Internal Server Error.',
                'Important security headers include Content-Security-Policy, X-Frame-Options, Strict-Transport-Security, X-Content-Type-Options, and Referrer-Policy.',
              ],
            },
            notesPrompt: 'Document the requests and responses observed, key headers, and any security-relevant findings. Note any missing security headers that could lead to vulnerabilities.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-04-01-03',
            title: 'Cookies and Session Management',
            moduleId: 'module-04-01-01',
            toolId: 'tool-04-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Examine cookies and session management using Developer Tools.',
              'Understand how cookies track user state and identify security concerns.',
              'Inspect cookie attributes (secure, HttpOnly, SameSite).',
            ],
            theory: 'Cookies are small pieces of data stored by the browser and sent with each request to the server. They are used to maintain stateful information (e.g., session identifiers). Cookie attributes control their behavior: the `Secure` attribute ensures they are only sent over HTTPS, `HttpOnly` prevents access via JavaScript, and `SameSite` mitigates cross-site request forgery (CSRF) attacks. Understanding cookie management is essential for web security analysis.',
            toolOverview: {
              whatItIs: 'Cookie and session management inspection in Developer Tools.',
              whyItExists: 'Provides visibility into how websites track state and identify security concerns related to cookie misconfiguration.',
              problemsItSolves: ['Identifying session fixation risks', 'Detecting insecure cookie attributes', 'Understanding CSRF vulnerabilities'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Cookie list and details', 'Attribute inspection (Secure, HttpOnly, SameSite)', 'Search and filter cookies'],
              strengths: ['Direct view of cookies set by the current site', 'Attribute inspection', 'Search capability'],
              limitations: ['Only shows cookies for the current domain and context', "Does not show cookies set by iframes or third-party contexts unless explicitly inspected"],
              professionalUse: 'Web security analysis, session management testing, vulnerability research, CSRF testing.',
              comparisonWithSimilar: 'External tools and browser extensions provide similar cookie inspection capabilities. Browser Developer Tools offer the most direct and lightweight inspection.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Open the Application panel',
                  description: 'In Developer Tools, go to More tools > Application (or press Cmd+Shift+E / Ctrl+Shift+E) to open the Application panel.',
                  purpose: 'Learn to open the Application panel.',
                },
                {
                  step: 2,
                  title: 'View cookies',
                  description: 'Expand the Cookies section and select the current domain to view all cookies and their attributes.',
                  purpose: 'Learn to view cookies.',
                },
              ],
              expectedObservations: [
                'The Application panel provides access to cookie storage.',
                'Cookies are listed with their name, value, and attributes.',
              ],
            },
            independentPractice: {
              task: 'Open Developer Tools, go to the Application panel, view the cookies for the current domain, and inspect the Secure, HttpOnly, and SameSite attributes for each cookie.',
              hints: [
                'Navigate to More tools > Application (or Cmd+Shift+E / Ctrl+Shift+E).',
                'Expand the Cookies section and select the domain.',
              ],
            },
            verification: {
              criteria: [
                'You can open the Application panel and view cookies.',
                'You can inspect cookie attributes (Secure, HttpOnly, SameSite).',
              ],
              howToCheck: 'Open DevTools, go to Application > Cookies, and view the attributes of each cookie.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting to navigate to the Application panel; the Network panel only shows cookies in request headers, not persistent storage.',
                whyItOccurs: 'Cookies are stored in the browser\'s application storage, accessible via the Application panel.',
                howToAvoid: 'Remember: Elements > Resources > Application > Cookies (or Resources > Cookies in older versions).',
              },
              {
                mistake: 'Overlooking the SameSite attribute; it is critical for CSRF protection but often overlooked.',
                whyItOccurs: 'The SameSite attribute may be listed but not fully understood.',
                howToAvoid: 'Study the three SameSite values (Lax, Strict, None) and their security implications.',
              },
            ],
            knowledgeReview: {
              questions: [
                'Where can you view cookies in Developer Tools?',
                'What does the Secure attribute do?',
                'What does the HttpOnly attribute do?',
                'What is the SameSite attribute and why is it important?',
              ],
              answers: [
                'Application panel > Cookies.',
                'Ensures the cookie is only sent over HTTPS.',
                'Prevents JavaScript from accessing the cookie, mitigating XSS-based theft.',
                'Controls whether the cookie is sent with cross-site requests, helping to mitigate CSRF attacks. Values: Lax, Strict, None.',
              ],
            },
            notesPrompt: 'Document the cookies observed, their attributes, and any security concerns identified. Note any cookies missing the Secure or HttpOnly attributes, or with a SameSite value that may need adjustment.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-04-01-04',
            title: 'Security Headers',
            moduleId: 'module-04-01-01',
            toolId: 'tool-04-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Identify and evaluateセキュリティヘッダー in HTTP responses.',
              'Understand the purpose of common security headers.',
              'Detect missing or misconfigured security headers.',
            ],
            theory: 'Security headers are HTTP response headers that tell the browser how to handle the page, reducing common vulnerabilities. Key security headers include Content-Security-Policy (XSS protection), X-Frame-Options (clickjacking protection), Strict-Transport-Security (HTTPS enforcement), X-Content-Type-Options (MIME-type sniffing prevention), and Referrer-Policy (referrer information control). Identifying missing or misconfigured headers is a critical first step in web application security assessment.',
            toolOverview: {
              whatItIs: 'Security header analysis in Developer Tools.',
              whyItExists: 'Provides a quick way to identify common web application security weaknesses. Misconfigured or missing security headers are among the most frequent vulnerabilities found in web application assessments.',
              problemsItSolves: ['Identifying missing security headers', 'Detecting insecure configurations', 'Guiding remediation efforts'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Header list', 'Description and purpose', 'Status indicator (present/missing/weak)'],
              strengths: ['Quick identification of common weaknesses', 'Built-in descriptions of each header\'s purpose', 'Supports remediation prioritization'],
              limitations: ['May not cover all possible security headers', 'Does not validate configuration correctness', 'Only reflects the response from the current request'],
              professionalUse: 'Web application security assessment, vulnerability research, security hardening, compliance checking.',
              comparisonWithSimilar: 'External tools and security scanning tools (e.g., OWASP ZAP, Burp Suite) provide similar header analysis. Browser Developer Tools offer the most immediate, no-setup method.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Open the Network panel, reload the page, and select a request',
                  description: 'Go to the Headers section and scroll to the Response Headers to view all headers.',
                  purpose: 'Learn to view security headers.',
                },
                {
                  step: 2,
                  title: 'Identify key security headers',
                  description: 'Look for Content-Security-Policy, X-Frame-Options, Strict-Transport-Security, X-Content-Type-Options, and Referrer-Policy.',
                  purpose: 'Learn to identify security headers.',
                },
              ],
              expectedObservations: [
                'The Response Headers section lists all headers sent by the server.',
                'Key security headers may be present or marked as missing/weak.',
              ],
            },
            independentPractice: {
              task: 'Open Developer Tools, go to the Network panel, reload the page, select a request, and in the Headers section identify whether the following security headers are present: Content-Security-Policy, X-Frame-Options, Strict-Transport-Security, X-Content-Type-Options, Referrer-Policy.',
              hints: [
                'Use the filter bar to search for specific header names (e.g., type "Content-Security-Policy" to find it quickly).',
                'If a header is missing, note it as a potential finding.',
              ],
            },
            verification: {
              criteria: [
                'You can open the Network panel and view response headers.',
                'You can identify the presence or absence of key security headers.',
              ],
              howToCheck: 'Open DevTools, go to Network, reload, select a request, and check for the listed security headers.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to distinguish between request and response headers.',
                whyItOccurs: 'Both are listed in the Headers panel, but security headers are typically in the Response Headers section.',
                howToAvoid: 'Always check the \'Response Headers\' section, not the \'Request Headers\' section.',
              },
              {
                mistake: 'Assuming the presence of a header ensures correct configuration.',
                whyItOccurs: 'A header may be present but misconfigured (e.g., CSP with too narrow or too broad directives).',
                howToAvoid: 'Familiarize yourself with the recommended configuration for each header, and verify the values and directives, not just presence.',
              },
            ],
            knowledgeReview: {
              questions: [
                'Where are security headers typically found (request or response)?',
                'What does the Content-Security-Policy header do?',
                'What is the purpose of Strict-Transport-Security?',
              ],
              answers: [
                'Response Headers.',
                'Content-Security-Policy (CSP) is an XSS mitigation that restricts the sources of scripts, styles, and other resources.',
                'Strict-Transport-Security (HSTS) tells the browser to only use HTTPS for future visits to the domain, enforcing HTTPS encryption.',
              ],
            },
            notesPrompt: 'Document the security headers present or missing, and any observations about their configuration. Note any headers that are present but may be misconfigured, and prioritize remediation based on the potential impact.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-04-01-05',
            title: 'CORS and Cross-Origin Security',
            moduleId: 'module-04-01-01',
            toolId: 'tool-04-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Understand CORS (Cross-Origin Resource Sharing) and its security implications.',
              'Identify CORS configuration in Developer Tools.',
              'Evaluate whether CORS is properly configured for the application.',
            ],
            theory: 'Cross-Origin Resource Sharing (CORS) is a browser security mechanism that controls how web pages from one origin can request resources from a different origin. CORS is configured via the `Access-Control-Allow-Origin` response header. Improperly configured CORS can allow malicious websites to access sensitive data from your application. Understanding CORS is essential for web security analysis and debugging cross-origin requests.',
            toolOverview: {
              whatItIs: 'CORS analysis in Developer Tools.',
              whyItExists: 'Provides visibility into cross-origin request policies. Misconfigured CORS is a common vulnerability that can lead to data exposure.',
              problemsItSolves: ['Understanding cross-origin request policies', 'Identifying overly permissive CORS configurations', 'Debugging cross-origin request failures'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Access-Control-Allow-Origin header', 'Preflight requests (OPTIONS)', 'Origin inspection'],
              strengths: ['Direct visibility into CORS configuration', 'Helps identify overly permissive policies', 'Integrated with the browsing context'],
              limitations: ["Does not test whether the CORS configuration can be exploited", 'Only reflects the configuration for the current origin'], 
              professionalUse: 'Web security analysis, CORS vulnerability testing, debugging cross-origin requests.',
              comparisonWithSimilar: 'External tools and security scanners provide similar CORS analysis. Browser Developer Tools offer the most immediate method for examining CORS headers.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Open the Network panel and make a cross-origin request',
                  description: 'Navigate to a different origin (or use a tool like curl) and observe the request and response headers, particularly the Access-Control-Allow-Origin header.',
                  purpose: 'Learn to observe CORS headers.',
                },
                {
                  step: 2,
                  title: 'Inspect the CORS configuration',
                  description: 'In the response headers, look for Access-Control-Allow-Origin and any related preflight (OPTIONS) requests.',
                  purpose: 'Learn to evaluate CORS configuration.',
                },
              ],
              expectedObservations: [
                'The response may include `Access-Control-Allow-Origin: *` (permissive) or a specific origin (restrictive).',
                'Preflight OPTIONS requests may be made before the actual request.',
              ],
            },
            independentPractice: {
              task: 'Navigate to a different origin (or use an API testing tool) and observe the CORS headers in the response. Identify whether the Access-Control-Allow-Origin is set to a specific origin or `*`, and note whether a preflight OPTIONS request is made.',
              hints: [
                'Use a different URL or an API testing tool like Postman.',
                'Look for the `Access-Control-Allow-Origin` header in the response.',
                'Check for an `OPTIONS` preflight request in the Network panel.',
              ],
            },
            verification: {
              criteria: [
                'You can observe CORS headers in the Network panel.',
                'You can identify whether CORS is permissive (`*`) or restrictive (specific origin).',
              ],
              howToCheck: 'Make a cross-origin request and inspect the Access-Control-Allow-Origin header.',
            },
            commonMistakes: [
              {
                mistake: 'Assuming `Access-Control-Allow-Origin: *` is always a vulnerability.',
                whyItOccurs: 'In some cases, a wildcard CORS policy is intentional for public APIs.',
                howToAvoid: 'Evaluate the context: public APIs may legitimately use `*`, while user-data applications should use specific origins.',
              },
              {
                mistake: 'Failing to inspect the OPTIONS preflight request.',
                whyItOccurs: 'The preflight request is easy to miss if not looking for it, especially for complex cross-origin requests.',
                howToAvoid: 'Always check for OPTIONS requests in the Network panel when analyzing cross-origin behavior.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of CORS?',
                'What does `Access-Control-Allow-Origin: *` mean?',
                'What is a preflight OPTIONS request?',
              ],
              answers: [
                'CORS is a browser security mechanism that controls how web pages from one origin can request resources from a different origin.',
                'Allows all origins to access the resource (permissive).',
                'An automatic request the browser makes before the actual request for complex cross-origin requests (e.g., POST, PUT, DELETE) to verify that the server allows the request.',
              ],
            },
            notesPrompt: 'Document the CORS configuration observed, whether it is permissive or restrictive, and any implications for the application\'s security. Note any preflight requests and their configurations.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
        ],
      },
    ],
    order: 1,
  },
  {
    id: 'tool-04-02',
    name: 'OWASP ZAP',
    description: 'Open Web Application Security Scanner. Find vulnerabilities in web applications using automated scanning and manual testing.',
    domainId: 'domain-04',
    category: 'Testing',
    color: '#8b5cf6',
    difficulty: 'Intermediate',
    estimatedSessions: 10,
    modules: [
      {
        id: 'module-04-02-01',
        title: 'OWASP ZAP Fundamentals',
        description: 'Introduction to OWASP ZAP and basic setup.',
        lessons: [
          {
            id: 'lesson-04-02-01',
            title: 'OWASP ZAP Fundamentals',
            moduleId: 'module-04-02-01',
            toolId: 'tool-04-02',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Familiarize yourself with the OWASP ZAP interface.',
              'Perform basic active and passive scanning.',
              'Understand ZAP\'s role in web application security testing.',
            ],
            theory: 'OWASP ZAP (Zed Attack Proxy) is a free, open-source web application security scanner maintained by OWASP. It is designed to find vulnerabilities in web applications during development and testing. ZAP provides both automated scanners and manual testing tools, making it suitable for beginners and experienced testers alike. The interface consists of several tabs and menus for navigating sites, viewing alerts, and configuring scans.',
            toolOverview: {
              whatItIs: 'OWASP ZAP is a free, open-source web application security scanner.',
              whyItExists: 'Provides an accessible, cost-effective solution for web application security testing. Essential for organizations seeking to identify vulnerabilities without commercial scanner licensing costs.',
              problemsItSolves: ['Identifying web vulnerabilities', 'Testing security during development', 'Generating vulnerability reports'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Automated scanners', 'Manual testing tools', 'Alert management', 'API discovery', 'Report generation'],
              strengths: ['Free and open-source', 'Active community support', 'Comprehensive vulnerability coverage', 'Extensible via extensions'],
              limitations: ['May produce false positives', 'Configuration can be complex for first-time users', 'Performance may be slow on large applications'],
              professionalUse: 'Web application security testing, vulnerability assessment, penetration testing, compliance scanning.',
              comparisonWithSimilar: 'Commercial scanners like Burp Suite provide similar capabilities with additional features and support. ZAP offers a powerful open-source alternative.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Start ZAP and access the interface',
                  description: 'Launch OWASP ZAP (typically via the command line or desktop shortcut) and access the interface at http://localhost:8080.',
                  purpose: 'Learn to access the ZAP interface.',
                },
                {
                  step: 2,
                  title: 'Configure a basic scan',
                  description: 'Use the \"Quick Start\" wizard to configure a scan of the target URL, including enabling active and passive scanning.',
                  purpose: 'Learn to configure a basic scan.',
                },
                {
                  step: 3,
                  title: 'View scan results',
                  description: 'After the scan completes, view the alerts generated in the \"Alerts\" tab.',
                  purpose: 'Learn to view scan results.',
                },
              ],
              expectedObservations: [
                'The ZAP interface provides access to scan configuration and results.',
                'The \"Quick Start\" wizard guides users through the scan configuration process.',
                'The \"Alerts\" tab displays identified vulnerabilities with severity levels.',
              ],
            },
            independentPractice: {
              task: 'Launch OWASP ZAP, use the \"Quick Start\" wizard to scan a local web application (e.g., OWASP Juice Shop at http://localhost:3000), and view the generated alerts.',
              hints: [
                'Ensure the local web application is running before starting the scan.',
                'The default ZAP port is 8080.',
              ],
            },
            verification: {
              criteria: [
                'You can access the ZAP interface.',
                'You can configure and run a basic scan.',
                'You can view the generated alerts.',
              ],
              howToCheck: 'Launch ZAP, scan a local application, and verify the alerts are displayed.',
            },
            commonMistakes: [
              {
                mistake: 'Running a scan against an unreachable target.',
                whyItOccurs: 'The target URL must be accessible from the machine running ZAP.',
                howToAvoid: 'Verify the target URL is correct and the web application is running.',
              },
              {
                mistake: 'Overlooking the difference between active and passive scanning.',
                whyItOccurs: 'Active scanning modifies requests to test for vulnerabilities, while passive scanning observes traffic without modification.',
                howToAvoid: 'Understand the difference: active scanning is more thorough but may cause side effects; passive scanning is safer but less comprehensive.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is OWASP ZAP and who maintains it?',
                'What is the difference between active and passive scanning?',
                'What are the main strengths of ZAP?',
              ],
              answers: [
                'OWASP ZAP is a free, open-source web application scanner maintained by OWASP.',
                'Active scanning modifies requests to test for vulnerabilities; passive scanning observes traffic without modification.',
                'Strengths include being free, open-source, community-supported, and comprehensive.',
              ],
            },
            notesPrompt: 'Document the ZAP interface, scan configuration, and any alerts generated. Note the difference between active and passive scanning.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-04-02-02',
            title: 'Active and Passive Scanning',
            moduleId: 'module-04-02-01',
            toolId: 'tool-04-02',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Differentiate between active and passive scanning in OWASP ZAP.',
              'Configure active scans to identify vulnerabilities.',
              'Use passive scanning to observe traffic without modification.',
            ],
            theory: 'Active scanning in ZAP modifies and sends test requests to the target application to identify vulnerabilities such as SQL injection, XSS, and configuration issues. Passive scanning observes and analyzes actual traffic between the browser and the application, identifying potential issues based on observed patterns without modifying requests. Both approaches are complementary and provide different perspectives on application security.',
            toolOverview: {
              whatItIs: 'Active and passive scanning in OWASP ZAP.',
              whyItExists: 'Provides complementary methods for identifying web application vulnerabilities. Active scanning is more thorough but may cause side effects, while passive scanning is safer but less comprehensive.',
              problemsItSolves: ['Identifying injection vulnerabilities', 'Detecting configuration issues', 'Observing real-world traffic patterns'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Active scan configurations', 'Passive interception', 'Alert generation'],
              strengths: ['Comprehensive vulnerability detection', 'Safe passive observation', 'Complementary approaches'],
              limitations: ['Active scanning may cause side effects', 'Passive scanning may miss certain vulnerability types', 'Both approaches require proper configuration'],
              professionalUse: 'Web application penetration testing, security assessment, vulnerability identification.',
              comparisonWithSimilar: 'Burp Suite offers similar scanning capabilities. ZAP provides a free, open-source alternative with both active and passive modes.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Configure and run an active scan',
                  description: 'Use ZAP\'s scan menus to configure an active scan of the target, selecting vulnerability categories such as SQL injection and XSS.',
                  purpose: 'Learn to configure active scanning.',
                },
                {
                  step: 2,
                  title: 'Configure and run a passive scan',
                  description: 'Use ZAP\'s intercept proxy to observe and analyze traffic between the browser and the target, noting any potential security issues.',
                  purpose: 'Learn to configure passive scanning.',
                },
              ],
              expectedObservations: [
                'The active scan identifies and reports vulnerabilities such as SQL injection and XSS.',
                'The passive scan observes and records traffic patterns, flagging potential issues.',
              ],
            },
            independentPractice: {
              task: 'Configure an active scan ZAP on a local web application, selecting SQL injection and XSS categories. Then configure a passive scan to intercept and observe login form traffic.',
              hints: [
                'Use ZAP\'s scan configuration menus to select vulnerability categories.',
                'Use the intercept proxy to capture and analyze login form traffic.',
              ],
            },
            verification: {
              criteria: [
                'You can configure and run an active scan.',
                'You can configure and run a passive scan.',
              ],
              howToCheck: 'Configure and run both scan types on a local application and verify the results.',
            },
            commonMistakes: [
              {
                mistake: 'Running active scans without proper authorization or in production environments without caution.',
                whyItOccurs: 'Active scanning can trigger security alarms or cause application instability.',
                howToAvoid: 'Always test active scans in development or staging environments first.',
              },
              {
                mistake: 'Failing to tune scan policies; default policies may produce excessive false positives.',
                whyItOccurs: 'Default scan policies are comprehensive and may include checks that are not relevant to the specific application.',
                howToAvoid: 'Review and tune scan policies to match the application\'s technology stack and known risks.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the difference between active and passive scanning?',
                'What vulnerability categories can active scanning identify?',
                'Why is tuning scan policies important?',
              ],
              answers: [
                'Active scanning modifies and tests requests; passive scanning observes traffic without modification.',
                'Active scanning can identify SQL injection, XSS, and configuration issues.',
                'Default policies may include irrelevant checks; tuning reduces false positives.',
              ],
            },
            notesPrompt: 'Document the scan configurations, vulnerability categories selected, and any alerts generated. Note any tuning adjustments made to reduce false positives.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-04-02-03',
            title: 'Context and User Sessions',
            moduleId: 'module-04-02-01',
            toolId: 'tool-04-02',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Understand the role of context and user sessions in ZAP scanning.',
              'Configure user roles and permissions for scanning.',
              'Use context definitions to customize scan behavior.',
            ],
            theory: 'ZAP uses context definitions to determine which scans to run and which to skip based on the application\'s domain, technology, and user roles. Proper context configuration ensures that scans are relevant and reduces false positives. User roles and permissions control who can scan, modify settings, and view results.',
            toolOverview: {
              whatItIs: 'Context and user session management in OWASP ZAP.',
              whyItExists: 'Allows customization of scanning behavior for different applications, reducing false positives and focusing on relevant vulnerability categories.',
              problemsItSolves: ['Reducing false positives', 'Focusing scans on relevant application areas', 'Managing user access to ZAP features'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Context definitions', 'User roles', 'Permission control'],
              strengths: ['Customized scanning', 'Reduced false positives', 'Access control'],
              limitations: ['Configuration complexity', 'Requires understanding of application architecture', 'May require periodic updates as applications evolve'],
              professionalUse: 'Web application security testing, focused vulnerability assessment, access-controlled scanning.',
              comparisonWithSimilar: 'Burp Suite offers similar context and user management features. ZAP provides a free, open-source alternative.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Create a new context',
                  description: 'Use ZAP\'s \"Manage Sites\" > \"Contexts\" to create a new context for the target application, defining the URL pattern and enabling relevant scan rules.',
                  purpose: 'Learn to create a context.',
                },
                {
                  step: 2,
                  title: 'Assign user roles',
                  description: 'Use ZAP\'s \"Users\" menu to assign roles (e.g., admin, standard user) and permissions to team members.',
                  purpose: 'Learn to assign user roles.',
                },
              ],
              expectedObservations: [
                'The context is defined with a URL pattern and selected scan rules.',
                'User roles and permissions are assigned and can be verified in the ZAP interface.',
              ],
            },
            independentPractice: {
              task: 'Create a new context for a test web application, defining the URL pattern as http://localhost:3000/*, and assign a user role with scan permissions.',
              hints: [
                'Use \"Manage Sites\" > \"Contexts\" > \"Add\" to create a new context.',
                'Assign roles via \"Users\" > \"Add\" and configure permissions.',
              ],
            },
            verification: {
              criteria: [
                'You can create a new context.',
                'You can assign user roles and permissions.',
              ],
              howToCheck: 'Create a context and assign a role, then verify the configuration in the ZAP interface.',
            },
            commonMistakes: [
              {
                mistake: 'Creating contexts with overly broad URL patterns, scanning more than intended.',
                whyItOccurs: 'Broad patterns may include subdomains or paths not relevant to the target application.',
                howToAvoid: 'Use specific URL patterns that match the target application precisely.',
              },
              {
                mistake: 'Failing to assign appropriate user roles, leading to unauthorized scanning.',
                whyItOccurs: 'Without proper permissions, users may not be able to scan or may have excessive privileges.',
                howToAvoid: 'Define roles based on the principle of least privilege.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is the purpose of a ZAP context?',
                'How do user roles and permissions work in ZAP?',
                'Why is context configuration important for reducing false positives?',
              ],
              answers: [
                'A ZAP context defines which scans to run based on the application\'s domain and technology.',
                'User roles and permissions control who can scan, modify settings, and view results.',
                'Proper context configuration ensures relevant scan rules are applied, reducing irrelevant alerts.',
              ],
            },
            notesPrompt: 'Document the context configuration, URL patterns, and user roles assigned. Note any adjustments made to reduce false positives.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-04-02-04',
            title: 'Report Generation',
            moduleId: 'module-04-02-01',
            toolId: 'tool-04-02',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Generate vulnerability reports from ZAP scan results.',
              'Customize report content and format.',
              'Prioritize vulnerabilities based on severity and risk.',
            ],
            theory: 'ZAP generates detailed vulnerability reports containing identified issues, severity levels, affected URLs, and remediation guidance. Reports can be customized to focus on specific vulnerability types, severity ranges, or export formats (HTML, JSON, CSV). Prioritization is based on OWASP risk ratings and business impact.',
            toolOverview: {
              whatItIs: 'Report generation from ZAP scan results.',
              whyItExists: 'Provides structured documentation of identified vulnerabilities for stakeholders, development teams, and compliance auditors. Essential for tracking remediation progress.',
              problemsItSolves: ['Documenting identified vulnerabilities', 'Prioritizing remediation efforts', 'Compliance with reporting standards'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Report templates', 'Customizable content', 'Export formats (HTML, JSON, CSV)'],
              strengths: ['Detailed vulnerability information', 'Exportable formats', 'Severity prioritization'],
              limitations: ['Report customization may require template editing', 'Export formats may lose some interactive ZAP features'],
              professionalUse: 'Vulnerability documentation, remediation tracking, compliance audits, stakeholder reporting.',
              comparisonWithSimilar: 'Burp Suite provides similar report generation. ZAP offers a free, open-source alternative with flexible export options.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Generate an HTML report',
                  description: 'After a scan, use \"Report\" > \"Generate Report\" > \"HTML\" to create a detailed vulnerability report.',
                  purpose: 'Learn to generate a report.',
                },
                {
                  step: 2,
                  title: 'Customize and export',
                  description: 'Customize the report content by selecting which vulnerabilities to include, then export in the desired format.',
                  purpose: 'Learn to customize and export reports.',
                },
              ],
              expectedObservations: [
                'The HTML report includes vulnerability details, severity, affected URLs, and remediation guidance.',
                'The report can be exported in HTML, JSON, or CSV format.',
              ],
            },
            independentPractice: {
              task: 'Run a scan on a test application, then generate an HTML report and customize it to include only high and critical severity vulnerabilities.',
              hints: [
                'Use \"Report\" > \"Generate Report\" and select the desired severity levels.',
                'Choose the export format (HTML, JSON, CSV) and save the report.',
              ],
            },
            verification: {
              criteria: [
                'You can generate a vulnerability report from ZAP scan results.',
                'You can customize and export the report.',
              ],
              howToCheck: 'Run a scan, generate a report, and verify the correct content and format.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to prioritize vulnerabilities; including all severity levels can overwhelm stakeholders.',
                whyItOccurs: 'Including all vulnerabilities may mask the most critical issues.',
                howToAvoid: 'Focus on high and critical severity vulnerabilities for executive reports, or provide a comprehensive view for technical teams.',
              },
              {
                mistake: 'Failing to review the report for accuracy before exporting.',
                whyItOccurs: 'Scans may produce false positives; reviewing ensures report quality.',
                howToAvoid: 'Always review the generated report for accuracy before sharing with stakeholders.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What formats can ZAP reports be exported in?',
                'How are vulnerabilities prioritized in ZAP reports?',
                'Why is report review important?',
              ],
              answers: [
                'ZAP reports can be exported in HTML, JSON, and CSV formats.',
                'Vulnerabilities are prioritized based on OWASP risk ratings and business impact.',
                'Reviewing ensures accuracy and avoids sharing false positives with stakeholders.',
              ],
            },
            notesPrompt: 'Document the generated report, including the format, severity selection, and any customizations. Note any findings or observations about the vulnerability landscape.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-04-02-05',
            title: 'API Security Testing',
            moduleId: 'module-04-02-01',
            toolId: 'tool-04-02',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use ZAP to test API security and identify vulnerabilities.',
              'Understand API-specific security concerns such as API authentication and rate limiting.',
              'Configure ZAP for REST API and SOAP scanning.',
            ],
            theory: 'APIs (Application Programming Interfaces) are essential for modern web applications, providing programmatic access to functionality and data. API security testing involves identifying vulnerabilities such as improper authentication, authorization flaws, and injection flaws. ZAP supports scanning of REST and SOAP APIs, including handling of authentication methods such as API keys, OAuth, and JWT.',
            toolOverview: {
              whatItIs: 'API security testing in OWASP ZAP.',
              whyItExists: 'Provides capabilities to identify vulnerabilities in APIs, which are increasingly targeted by attackers. Essential for modern web application security.',
              problemsItSolves: ['Identifying API authentication flaws', 'Detecting injection vulnerabilities in API endpoints', 'Testing rate limiting and API abuse'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['REST and SOAP support', 'Authentication handling (API keys, OAuth, JWT)', 'API view and exploration'],
              strengths: ['API-specific scanning capabilities', 'Authentication method support', 'API exploration and documentation'],
              limitations: ['Complex API schemas may require careful configuration', 'SOAP support is less comprehensive than REST'],
              professionalUse: 'API security assessment, API vulnerability testing, API compliance validation.',
              comparisonWithSimilar: 'Postman and SoapUI provide API testing capabilities. ZAP offers integrated web and API scanning within a single tool.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Configure API authentication',
                  description: 'Set up API key authentication in ZAP by defining the API key header and value in the \"APIs\" section.',
                  purpose: 'Learn to configure API authentication.',
                },
                {
                  step: 2,
                  title: 'Run a REST API scan',
                  description: 'Use ZAP\'s API scan feature to scan a sample REST endpoint, observing the identified vulnerabilities.',
                  purpose: 'Learn to run a REST API scan.',
                },
              ],
              expectedObservations: [
                'The API key is configured in ZAP\'s API management section.',
                'The REST API scan identifies vulnerabilities specific to the endpoint.',
              ],
            },
            independentPractice: {
              task: 'Configure API key authentication in ZAP for a sample REST API endpoint (e.g., using an \"X-API-Key\" header). Then run a REST API scan and identify any authentication or injection vulnerabilities.',
              hints: [
                'Use the \"APIs\" section to define the header name and value.',
                'Use ZAP\'s API scan feature targeting the endpoint URL.',
              ],
            },
            verification: {
              criteria: [
                'You can configure API authentication in ZAP.',
                'You can run a REST API scan and identify vulnerabilities.',
              ],
              howToCheck: 'Configure the API key, run the scan, and verify the identified vulnerabilities.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting to configure API authentication; ZAP may not test the API endpoints correctly.',
                whyItOccurs: 'ZAP requires explicit configuration to test authenticated APIs.',
                howToAvoid: 'Always configure the authentication method before running API scans.',
              },
              {
                mistake: 'Running scans against production APIs without proper authorization.',
                whyItOccurs: 'API scans can modify state or expose sensitive data.',
                howToAvoid: 'Always test API scans in development or staging environments first.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you configure API authentication in ZAP?',
                'What API types does ZAP support for scanning?',
                'Why should API scans be tested in staging environments?',
              ],
              answers: [
                'Use the \"APIs\" section to define the header name, value, and authentication scheme.',
                'ZAP supports REST and SOAP API scanning.',
                'API scans can modify state or expose sensitive data; staging environments are safer.',
              ],
            },
            notesPrompt: 'Document the API authentication configuration, the scan results, and any vulnerabilities identified. Note the environment (staging vs. production) and any adjustments made.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
        ],
      },
    ],
    order: 2,
  },
  {
    id: 'tool-04-03',
    name: 'Burp Suite Community Edition',
    description: 'Platform for web application security testing. Intercept proxy for modifying requests, scanner, and extender ecosystem.',
    domainId: 'domain-04',
    category: 'Testing',
    color: '#ef4444',
    difficulty: 'Intermediate',
    estimatedSessions: 12,
    modules: [
      {
        id: 'module-04-03-01',
        title: 'Burp Suite Fundamentals',
        description: 'Introduction to Burp Suite and basic setup.',
        lessons: [
          {
            id: 'lesson-04-03-01',
            title: 'Burp Suite Fundamentals',
            moduleId: 'module-04-03-01',
            toolId: 'tool-04-03',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Familiarize yourself with the Burp Suite interface.',
              'Perform basic interception and scanning.',
              'Understand Burp Suite\'s role in web application security testing.',
            ],
            theory: 'Burp Suite is a leading platform for web application security testing, developed by PortSwigger. It consists of several components, including an intercepting proxy, a scanner, and an extender framework. The Community Edition provides core functionality for intercepting and modifying HTTP/HTTPS requests, performing manual security testing, and running automated scans. Burp Suite is widely used by security professionals and penetration testers worldwide.',
            toolOverview: {
              whatItIs: 'Burp Suite is a leading platform for web application security testing.',
              whyItExists: 'Provides a comprehensive set of tools for web application security testing, from interception and manual testing to automated scanning. Industry-standard tool for penetration testers and security professionals.',
              problemsItSolves: ['Intercepting and modifying HTTP/HTTPS requests', 'Performing manual security testing', 'Running automated scans'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Intercepting proxy', 'Scanner', 'Extension ecosystem', 'Repeater tool', 'Decoder'],
              strengths: ['Industry-standard tool', 'Comprehensive feature set', 'Extensible via extensions', 'Active community support'],
              limitations: ['Community Edition lacks some advanced features of the Professional Edition', 'License cost for Professional Edition', 'Steep learning curve for new users'],
              professionalUse: 'Web application penetration testing, security assessment, penetration testing, vulnerability research.',
              comparisonWithSimilar: 'OWASP ZAP provides a free, open-source alternative. Burp Suite Community Edition offers a feature-rich, widely-adopted platform with a steeper learning curve but more advanced capabilities.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Start Burp Suite and configure the proxy',
                  description: 'Launch Burp Suite and configure the browser proxy to intercept traffic at http://localhost:8080.',
                  purpose: 'Learn to start Burp Suite and configure interception.',
                },
                {
                  step: 2,
                  title: 'Intercept a request',
                  description: 'Use the Burp Suite proxy to intercept a request to the target web application, modify the parameters, and forward the request.',
                  purpose: 'Learn to intercept and modify requests.',
                },
              ],
              expectedObservations: [
                'Burp Suite starts and the proxy listener is configured at localhost:8080.',
                'The proxy intercepts the request, allowing modification before forwarding.',
                'Intercepted requests appear in the "History" tab.',
              ],
            },
            independentPractice: {
              task: 'Launch Burp Suite, configure the browser proxy to http://localhost:8080, intercept a request to a local web application, and modify a parameter before forwarding.',
              hints: [
                'Configure the browser\'s proxy settings to use localhost:8080.',
                'Use the "Intercept is on" toggle in Burp Suite.',
              ],
            },
            verification: {
              criteria: [
                'You can start Burp Suite and configure the proxy.',
                'You can intercept and modify a request.',
              ],
              howToCheck: 'Start Burp Suite, configure the proxy, intercept a request, and verify the modification.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to configure the browser proxy; Burp Suite cannot intercept traffic.',
                whyItOccurs: 'The browser must use Burp Suite as its proxy to intercept requests.',
                howToAvoid: 'Always configure the browser\'s proxy settings to match Burp Suite\'s listening port (default 8080).',
              },
              {
                mistake: 'Forgetting to click "Forward" after modifying a request; the request remains intercepted.',
                whyItOccurs: 'Intercepted requests must be manually forwarded or blocked.',
                howToAvoid: 'After modifying a request, click "Forward" to send it to the target, or "Drop" to discard it.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you start Burp Suite and configure interception?',
                'How do you intercept and modify a request?',
                'What are the main components of Burp Suite?',
              ],
              answers: [
                'Launch Burp Suite and configure the browser proxy to localhost:8080.',
                'Use the proxy to intercept a request, modify the parameters, and click "Forward".',
                'Burp Suite consists of an intercepting proxy, scanner, and extender framework.',
              ],
            },
            notesPrompt: 'Document the Burp Suite setup, proxy configuration, and any intercepted requests. Note the differences between Community and Professional Edition features.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-04-03-02',
            title: 'Interception and Modification',
            moduleId: 'module-04-03-01',
            toolId: 'tool-04-03',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Use Burp Suite\'s intercepting proxy to intercept and modify HTTP/HTTPS requests.',
              'Understand how request modification can reveal vulnerabilities.',
              'Use the Repeater tool to test modified requests.',
            ],
            theory: 'Burp Suite\'s intercepting proxy sits between the browser and the target application, allowing interception and modification of HTTP/HTTPS requests. This capability is essential for security testing, as it allows testers to manipulate request parameters, headers, and body to identify vulnerabilities such as injection flaws, parameter tampering, and authentication bypass. The Repeater tool enables manual sending of modified requests to observe the application\'s response.',
            toolOverview: {
              whatItIs: 'Burp Suite intercepting proxy and Repeater tool.',
              whyItExists: 'Allows security testers to intercept and modify traffic in real-time, enabling manual exploration of application security. Essential for identifying vulnerabilities that automated scanners may miss.',
              problemsItSolves: ['Request modification for vulnerability testing', 'Parameter tampering analysis', 'Authentication bypass testing'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Intercepting proxy', 'Repeater tool', 'Request/response editing'],
              strengths: ['Real-time request modification', 'Manual testing capability', 'Detailed response analysis'],
              limitations: ['Requires understanding of HTTP/HTTPS protocol', 'Manual process can be time-consuming', 'May produce false positives'],
              professionalUse: 'Web application penetration testing, vulnerability research, authentication bypass testing.',
              comparisonWithSimilar: 'OWASP ZAP offers similar interception capabilities. Burp Suite is the industry-standard commercial alternative.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Intercept a login request',
                  description: 'Use Burp Suite\'s proxy to intercept the login request, modify the password parameter, and forward the request to test for authentication bypass.',
                  purpose: 'Learn to intercept and modify a login request.',
                },
                {
                  step: 2,
                  title: 'Use the Repeater tool',
                  description: 'Send the modified request to the Repeater tool and observe the application\'s response to test for authentication bypass.',
                  purpose: 'Learn to use the Repeater tool.',
                },
              ],
              expectedObservations: [
                'The proxy intercepts the login request.',
                'The modified request is sent to the Repeater tool, and the response is analyzed for authentication bypass vulnerabilities.',
              ],
            },
            independentPractice: {
              task: 'Intercept a login request using Burp Suite, modify the password parameter, and use the Repeater tool to send the modified request, observing the application\'s response for authentication bypass vulnerabilities.',
              hints: [
                'Use the proxy to intercept the request.',
                'Use the Repeater tool to send the modified request and analyze the response.',
              ],
            },
            verification: {
              criteria: [
                'You can intercept a request using Burp Suite.',
                'You can use the Repeater tool to test modified requests.',
              ],
              howToCheck: 'Intercept a request, modify it, and use the Repeater tool to send it, verifying the correct approach.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to remove or change the original parameter; the application may use the original value.',
                whyItOccurs: 'If the original parameter is not removed or changed, the application may use the default value.',
                howToAvoid: 'Always ensure the parameter is modified before forwarding.',
              },
              {
                mistake: 'Not checking the response thoroughly for authentication bypass success.',
                whyItOccurs: 'Authentication bypass may be indicated by session cookie changes or redirected pages.',
                howToAvoid: 'Examine the response cookies, status codes, and page content for signs of authentication bypass.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How does Burp Suite\'s intercepting proxy work?',
                'What is the purpose of the Repeater tool?',
                'How can request modification reveal vulnerabilities?',
              ],
              answers: [
                'The proxy sits between the browser and target, allowing interception and modification of requests.',
                'The Repeater tool enables manual sending of modified requests to observe the application\'s response.',
                'Modifying request parameters can reveal vulnerabilities such as injection flaws, parameter tampering, and authentication bypass.',
              ],
            },
            notesPrompt: 'Document the intercepted request, the modification made, and the Repeater tool analysis. Note any authentication bypass vulnerabilities discovered.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-04-03-03',
            title: 'Scanner Configuration and Use',
            moduleId: 'module-04-03-01',
            toolId: 'tool-04-03',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Configure and run Burp Suite\'s scanner to identify common web vulnerabilities.',
              'Customize scan scope and intensity.',
              'Interpret scanner results and prioritize findings.',
            ],
            theory: 'Burp Suite\'s scanner automates the identification of common web vulnerabilities, including SQL injection, XSS, CSRF, and more. Scan scope and intensity can be customized to focus on specific areas of the application, reducing false positives and scan duration. Scanner results are integrated with the Burp Suite workflow, including the ability to send interesting findings to the Repeater tool for manual verification.',
            toolOverview: {
              whatItIs: 'Burp Suite scanner configuration and use.',
              whyItExists: 'Automates the identification of common web vulnerabilities, saving time and providing comprehensive coverage. Essential for efficient security testing.',
              problemsItSolves: ['Identifying SQL injection, XSS, CSRF', 'Reducing manual testing effort', 'Providing comprehensive vulnerability coverage'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Scan configurations', 'Scope definition', 'Result integration'],
              strengths: ['Automated vulnerability identification', 'Customizable scope and intensity', 'Integration with Burp Suite workflow'],
              limitations: ['May produce false positives', 'Scan duration can be long for large applications', 'Configuration requires understanding of the application architecture'],
              professionalUse: 'Web application penetration testing, vulnerability assessment, security scanning.',
              comparisonWithSimilar: 'OWASP ZAP provides similar scanning capabilities. Burp Suite offers a commercial-grade scanner with extensive customization options.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Configure scan scope',
                  description: 'Use Burp Suite\'s \"Scan\" > \"Scope\" to define the target URL and exclude patterns, focusing the scan on the application under test.',
                  purpose: 'Learn to configure scan scope.',
                },
                {
                  step: 2,
                  title: 'Run the scanner',
                  description: 'Use the \"Scan\" > \"Start scan\" to begin an automated scan of the target, selecting vulnerability categories such as SQL injection and XSS.',
                  purpose: 'Learn to run the scanner.',
                },
              ],
              expectedObservations: [
                'The scan scope is defined, focusing the scan on the application under test.',
                'The scanner identifies and reports identified vulnerabilities.',
              ],
            },
            independentPractice: {
              task: 'Configure the scan scope for a test web application, excluding development and administrative paths. Then run the scanner selecting SQL injection and XSS categories, and view the identified vulnerabilities.',
              hints: [
                'Use \"Scan\" > \"Scope\" to define the target URL and exclude patterns.',
                'Use the \"Start scan\" button to begin the scan.',
              ],
            },
            verification: {
              criteria: [
                'You can configure scan scope.',
                'You can run the scanner and identify vulnerabilities.',
              ],
              howToCheck: 'Configure the scan scope, run the scanner, and verify the identified vulnerabilities.',
            },
            commonMistakes: [
              {
                mistake: 'Scanning too broad a scope, including development or administrative paths.',
                whyItOccurs: 'Scanning unnecessary paths increases scan duration and may produce false positives.',
                howToAvoid: 'Define the scope to focus on the application under test, excluding development and administrative paths.',
              },
              {
                mistake: 'Failing to tune scan intensity; default intensity may be too high for production environments.',
                whyItOccurs: 'Default intensity may include checks that cause performance issues or trigger security alarms.',
                howToAvoid: 'Start with low intensity and increase gradually based on the environment.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you configure scan scope in Burp Suite?',
                'What vulnerability categories can the scanner identify?',
                'How do you tune scan intensity?',
              ],
              answers: [
                'Use \"Scan\" > \"Scope\" to define the target URL and exclude patterns.',
                'The scanner can identify SQL injection, XSS, CSRF, and more.',
                'Start with low intensity and increase gradually based on the environment.',
              ],
            },
            notesPrompt: 'Document the scan scope configuration, the intensity setting, and the identified vulnerabilities. Note any tuning adjustments made to reduce false positives or scan duration.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-04-03-04',
            title: 'Exploitation and Reporting',
            moduleId: 'module-04-03-01',
            toolId: 'tool-04-03',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use Burp Suite to exploit identified vulnerabilities and demonstrate impact.',
              'Generate Burp Suite reports to document findings.',
              'Present findings to stakeholders in a clear and actionable format.',
            ],
            theory: 'Burp Suite provides tools for exploiting identified vulnerabilities to demonstrate their impact, including the Repeater tool for manual exploitation, the Collaborator tool for out-of-band testing, and the Reporter for generating professional reports. Exploitation demonstrates the real-world impact of vulnerabilities, supporting remediation efforts and stakeholder communication.',
            toolOverview: {
              whatItIs: 'Burp Suite exploitation and reporting.',
              whyItExists: 'Provides capabilities to demonstrate the impact of identified vulnerabilities, supporting remediation and stakeholder communication. Essential for penetration testing and security assessment.',
              problemsItSolves: ['Demonstrating vulnerability impact', 'Supporting remediation efforts', 'Stakeholder communication'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Repeater tool', 'Collaborator tool', 'Report generation'],
              strengths: ['Demonstrates real-world impact', 'Supports remediation efforts', 'Professional report generation'],
              limitations: ['Exploitation may cause application instability', 'Collaborator requires network connectivity', 'Report customization may require template editing'],
              professionalUse: 'Penetration testing, vulnerability assessment, security assessment, stakeholder reporting.',
              comparisonWithSimilar: 'OWASP ZAP provides report generation. Burp Suite offers a comprehensive platform for exploitation, reporting, and stakeholder communication.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Exploit a identified SQL injection vulnerability',
                  description: 'Use Burp Suite\'s Repeater tool to inject a payload into the vulnerable parameter and observe the application\'s response, demonstrating data extraction.',
                  purpose: 'Learn to exploit a vulnerability.',
                },
                {
                  step: 2,
                  title: 'Generate a report',
                  description: 'Use Burp Suite\'s \"Report\" section to generate a professional report documenting the identified vulnerabilities, their impact, and remediation recommendations.',
                  purpose: 'Learn to generate a report.',
                },
              ],
              expectedObservations: [
                'The Repeater tool is used to inject a payload and observe the application\'s response.',
                'The report includes vulnerability details, impact, and remediation recommendations.',
              ],
            },
            independentPractice: {
              task: 'Use the Repeater tool to exploit a identified SQL injection vulnerability by injecting a payload and observing the application\'s response for data extraction. Then generate a report documenting the vulnerability and remediation recommendations.',
              hints: [
                'Use the Repeater to inject common SQL injection payloads.',
                'Use \"Report\" > \"Generate Report\" to create a professional documentation.',
              ],
            },
            verification: {
              criteria: [
                'You can exploit a identified vulnerability using Burp Suite.',
                'You can generate a report documenting the findings.',
              ],
              howToCheck: 'Exploit the vulnerability and generate the report, verifying the correct approach.',
            },
            commonMistakes: [
              {
                mistake: 'Performing exploitation in production environments without authorization.',
                whyItOccurs: 'Exploitation can cause application instability or data corruption.',
                howToAvoid: 'Always test exploitation in development or staging environments with proper authorization.',
              },
              {
                mistake: 'Failing to document the exploitation steps and results; reporting requires detailed documentation.',
                whyItOccurs: 'Exploitation results may be lost if not documented.',
                howToAvoid: 'Always document the exploitation steps, payloads used, and the application\'s response.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How can Burp Suite be used to exploit vulnerabilities?',
                'What tools does Burp Suite provide for exploitation?',
                'Why is documentation of exploitation results important?',
              ],
              answers: [
                'Burp Suite provides the Repeater tool for manual exploitation, the Collaborator tool for out-of-band testing, and the Reporter for generating professional reports.',
                'The Repeater tool enables manual testing of payloads; the Collaborator tool detects out-of-band interactions.',
                'Documentation ensures that remediation efforts are supported and stakeholders have a clear understanding of the findings.',
              ],
            },
            notesPrompt: 'Document the exploitation steps, payloads used, and the application\'s response. Document the generated report content and any findings. Note any authorization considerations and the environment (staging vs. production).',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-04-03-05',
            title: 'API Security Testing',
            moduleId: 'module-04-03-01',
            toolId: 'tool-04-03',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Use Burp Suite to test API security and identify vulnerabilities.',
              'Understand API-specific security concerns such as API authentication and rate limiting.',
              'Configure Burp Suite for REST API and SOAP scanning.',
            ],
            theory: 'Burp Suite supports testing of REST and SOAP APIs, including handling of authentication methods such as API keys, OAuth, and JWT. API security testing involves identifying vulnerabilities such as improper authentication, authorization flaws, and injection flaws. Burp Suite\'s API support enables testers to explore API endpoints, test authentication mechanisms, and identify injection vulnerabilities.',
            toolOverview: {
              whatItIs: 'Burp Suite API security testing.',
              whyItExists: 'Provides capabilities to identify vulnerabilities in APIs, which are increasingly targeted by attackers. Essential for modern web application security testing.',
              problemsItSolves: ['Identifying API authentication flaws', 'Detecting injection vulnerabilities in API endpoints', 'Testing rate limiting and API abuse'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['REST and SOAP support', 'Authentication handling (API keys, OAuth, JWT)', 'API view and exploration'],
              strengths: ['API-specific scanning capabilities', 'Authentication method support', 'API exploration and documentation'],
              limitations: ['Complex API schemas may require careful configuration', 'SOAP support is less comprehensive than REST'],
              professionalUse: 'API security assessment, API vulnerability testing, API compliance validation.',
              comparisonWithSimilar: 'Postman and SoapUI provide API testing capabilities. Burp Suite offers integrated web and API scanning within a single tool.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Configure API authentication',
                  description: 'Set up API key authentication in Burp Suite by defining the API key header and value in the \"Proxy\" > \"Options\" > \"APIs\" section.',
                  purpose: 'Learn to configure API authentication.',
                },
                {
                  step: 2,
                  title: 'Run a REST API scan',
                  description: 'Use Burp Suite\'s scanner to scan a sample REST endpoint, observing the identified vulnerabilities.',
                  purpose: 'Learn to run a REST API scan.',
                },
              ],
              expectedObservations: [
                'The API key is configured in Burp Suite\'s API management section.',
                'The REST API scan identifies vulnerabilities specific to the endpoint.',
              ],
            },
            independentPractice: {
              task: 'Configure API key authentication in Burp Suite for a sample REST API endpoint (e.g., using an \"X-API-Key\" header). Then run the scanner and identify any authentication or injection vulnerabilities.',
              hints: [
                'Use the \"Proxy\" > \"Options\" > \"APIs\" section to define the header name and value.',
                'Use Burp Suite\'s scanner targeting the endpoint URL.',
              ],
            },
            verification: {
              criteria: [
                'You can configure API authentication in Burp Suite.',
                'You can run a scanner and identify vulnerabilities.',
              ],
              howToCheck: 'Configure the API key, run the scanner, and verify the identified vulnerabilities.',
            },
            commonMistakes: [
              {
                mistake: 'Forgetting to configure API authentication; Burp Suite may not test the API endpoints correctly.',
                whyItOccurs: 'Burp Suite requires explicit configuration to test authenticated APIs.',
                howToAvoid: 'Always configure the authentication method before running API scans.',
              },
              {
                mistake: 'Running scans against production APIs without proper authorization.',
                whyItOccurs: 'API scans can modify state or expose sensitive data.',
                howToAvoid: 'Always test API scans in development or staging environments first.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you configure API authentication in Burp Suite?',
                'What API types does Burp Suite support for scanning?',
                'Why should API scans be tested in staging environments?',
              ],
              answers: [
                'Use the \"Proxy\" > \"Options\" > \"APIs\" section to define the header name, value, and authentication scheme.',
                'Burp Suite supports REST and SOAP API scanning.',
                'API scans can modify state or expose sensitive data; staging environments are safer.',
              ],
            },
            notesPrompt: 'Document the API authentication configuration, the scan results, and any vulnerabilities identified. Note the environment (staging vs. production) and any adjustments made.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
        ],
      },
    ],
    order: 3,
  },
  {
    id: 'tool-04-04',
    name: 'OWASP WebGoat',
    description: 'Intentionally vulnerable web application for educational purposes. Learn by doing with guided lessons on common vulnerabilities.',
    domainId: 'domain-04',
    category: 'Education',
    difficulty: 'Beginner',
    estimatedSessions: 6,
    modules: [
      {
        id: 'module-04-04-01',
        title: 'WebGoat Fundamentals',
        description: 'Introduction to OWASP WebGoat and basic vulnerability exploration.',
        lessons: [
          {
            id: 'lesson-04-04-01',
            title: 'WebGoat Fundamentals',
            moduleId: 'module-04-04-01',
            toolId: 'tool-04-04',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Familiarize yourself with the OWASP WebGoat application.',
              'Understand the purpose of WebGoat as an educational tool.',
              'Identify the OWASP Top 10 vulnerabilities mapped to the application.',
            ],
            theory: 'OWASP WebGoat is a deliberately vulnerable web application designed for educational purposes, similar to OWASP Juice Shop. It maps to the OWASP Top 10, providing a safe, controlled environment to learn about common web application vulnerabilities. The application includes lessons on injection, broken authentication, sensitive data exposure, and other categories, allowing users to practice identifying and remediating vulnerabilities.',
            toolOverview: {
              whatItIs: 'OWASP WebGoat is a deliberately vulnerable web application.',
              whyItExists: 'Provides a safe, controlled environment for learning about web application vulnerabilities. Essential for education and training in web application security.',
              problemsItSolves: ['Learning web vulnerability identification', 'Practicing remediation techniques', 'Understanding the OWASP Top 10'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Deliberate vulnerabilities mapped to OWASP Top 10', 'Interactive lessons', 'Progress tracking'],
              strengths: ['Educational focus', 'Maps to OWASP Top 10', 'Safe and controlled environment'],
              limitations: ['Deliberately vulnerable, not suitable for production use', 'May not represent all real-world scenarios'],
              professionalUse: 'Web application security education, training, teaching, vulnerability research.',
              comparisonWithSimilar: 'OWASP Juice Shop and DVWA (Damn Vulnerable Web App) provide similar educational environments. WebGoat is noted for its long-standing presence and extensive lesson library.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Access OWASP WebGoat',
                  description: 'Start OWASP WebGoat (typically via a provided JNLP WebStart application or Docker container) and access the application at the provided URL.',
                  purpose: 'Learn to access the application.',
                },
                {
                  step: 2,
                  title: 'Explore the application',
                  description: 'Navigate through the WebGoat application, noting the various features and functionalities.',
                  purpose: 'Learn to explore the application.',
                },
              ],
              expectedObservations: [
                'The application starts and is accessible at the provided URL.',
                'The application includes various lessons and challenges mapping to the OWASP Top 10.',
              ],
            },
            independentPractice: {
              task: 'Start OWASP WebGoat, navigate the application, and view the lessons menu to see the OWASP Top 10 mappings.',
              hints: [
                'Start WebGoat via the provided method (JNLP or Docker).',
                'Access the application at the provided URL.',
              ],
            },
            verification: {
              criteria: [
                'You can access OWASP WebGoat.',
                'You can view the OWASP Top 10 mappings.',
              ],
              howToCheck: 'Start the application, navigate, and view the lessons menu, verifying the correct mappings are displayed.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to start the application; WebGoat requires specific startup methods (JNLP/Docker).',
                whyItOccurs: 'WebGoat may require Java Web Start or Docker to run.',
                howToAvoid: 'Follow the provided startup instructions for the chosen method.',
              },
              {
                mistake: 'Overlooking the lessons menu; the main interface may not immediately show the OWASP mappings.',
                whyItOccurs: 'The main interface focuses on lessons, but the mappings are in the lessons menu.',
                howToAvoid: 'Always check the lessons menu after starting the application.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you start OWASP WebGoat?',
                'What is the purpose of the lessons menu?',
                'What does the OWASP Top 10 mapping provide?',
              ],
              answers: [
                'Start via the provided JNLP WebStart application or Docker container.',
                'The lessons menu includes mappings to the OWASP Top 10 vulnerabilities.',
                'The mapping provides a structured learning path through the OWASP Top 10.',
              ],
            },
            notesPrompt: 'Document the application startup, the observed features, and the identified OWASP Top 10 mappings. Note any vulnerabilities that are particularly relevant or surprising.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-04-04-02',
            title: 'Vulnerability Categories and Lessons',
            moduleId: 'module-04-04-01',
            toolId: 'tool-04-04',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Identify the OWASP Top 10 vulnerability categories present in WebGoat.',
              'Understand the symptoms and risks of each category.',
              'Practice basic remediation techniques for each category.',
            ],
            theory: 'The OWASP Top 10 represents the most critical web application security risks, including injection, broken authentication, sensitive data exposure, XML External Entity (XXE), broken access control, security misconfiguration, cross-site scripting (XSS), insecure deserialization, using components with known vulnerabilities, and identification and authentication failures. WebGoat maps these categories to its lessons, allowing users to identify and practice remediation of each type.',
            toolOverview: {
              whatItIs: 'OWASP Top 10 vulnerability identification in WebGoat.',
              whyItExists: 'Provides a structured framework for understanding and identifying the most critical web application vulnerabilities. Essential for education and training.',
              problemsItSolves: ['Understanding the most critical risks', 'Structured learning path', 'Guided remediation practice'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['OWASP Top 10 mapping', 'Vulnerability status indicators', 'Remediation guidance'],
              strengths: ['Structured learning path', 'Maps to industry-standard framework', 'Guided remediation practice'],
              limitations: ['Deliberately vulnerable environment, not representative of all real-world scenarios', 'May not cover all OWASP Top 10 categories equally'],
              professionalUse: 'Web application security education, training, vulnerability research.',
              comparisonWithSimilar: 'OWASP Juice Shop and DVWA provide similar structured learning paths. WebGoat is noted for its long-standing presence and extensive lesson library.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'View the OWASP Top 10 vulnerabilities',
                  description: 'Navigate to the WebGoat lessons menu and view the OWASP Top 10 vulnerabilities mapped to the application.',
                  purpose: 'Learn to identify the vulnerability categories.',
                },
                {
                  step: 2,
                  title: 'Practice basic remediation',
                  description: 'Use the hints and guidance provided in WebGoat to practice basic remediation techniques for identified categories.',
                  purpose: 'Learn to practice remediation.',
                },
              ],
              expectedObservations: [
                'The lessons menu includes the OWASP Top 10 vulnerabilities with their status.',
                'Hints and guidance are provided for remediation practice.',
              ],
            },
            independentPractice: {
              task: 'Navigate to the lessons menu and identify the OWASP Top 10 categories present. Then practice basic remediation for one category, such as input validation for injection flaws.',
              hints: [
                'Use the lessons menu to see the list of mapped categories.',
                'Use the provided hints for remediation practice.',
              ],
            },
            verification: {
              criteria: [
                'You can identify the OWASP Top 10 categories present.',
                'You can practice basic remediation for one category.',
              ],
              howToCheck: 'Navigate to the lessons menu and identify the categories, then practice remediation for one category.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to access the lessons menu; the main interface may not immediately show the OWASP mappings.',
                whyItOccurs: 'The main interface focuses on lessons, but the mappings are in the lessons menu.',
                howToAvoid: 'Always check the lessons menu after starting the application.',
              },
              {
                mistake: 'Failing to understand the difference between the category name and the specific instance (e.g., \"reflected XSS\" vs. general XSS).',
                whyItOccurs: 'The lessons menu provides specific instance names mapped to the Top 10 categories.',
                howToAvoid: 'Read the provided descriptions and guidance for each listed vulnerability.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What are the OWASP Top 10 vulnerability categories present in WebGoat?',
                'How does WebGoat help practice remediation?',
                'What is the significance of the OWASP Top 10?',
              ],
              answers: [
                'The OWASP Top 10 includes injection, broken authentication, sensitive data exposure, XXE, broken access control, security misconfiguration, XSS, insecure deserialization, using components with known vulnerabilities, and identification and authentication failures.',
                'WebGoat provides a safe environment to identify and practice remediation of these categories, with hints and guidance.',
                'The OWASP Top 10 represents the most critical web application security risks, widely recognized and used for security education and assessment.',
              ],
            },
            notesPrompt: 'Document the identified OWASP Top 10 categories, their status, and any remediation practice performed. Note any categories that were particularly easy or difficult to identify or remediate.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-04-04-03',
            title: 'Remediation Techniques',
            moduleId: 'module-04-04-01',
            toolId: 'tool-04-04',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Apply remediation techniques for OWASP Top 10 vulnerabilities identified in WebGoat.',
              'Understand the importance of input validation, output encoding, and authentication best practices.',
              'Practice remediation for at least three different vulnerability categories.',
            ],
            theory: 'Remediation techniques for OWASP Top 10 vulnerabilities include input validation to prevent injection, output encoding to prevent XSS, proper authentication and session management to address broken authentication, and security misconfiguration fixes. Each category requires specific techniques, and practicing remediation in a controlled environment like WebGoat builds the skills needed for real-world applications.',
            toolOverview: {
              whatItIs: 'Remediation techniques for OWASP Top 10 vulnerabilities.',
              whyItExists: 'Provides practical guidance for fixing the most critical web application vulnerabilities. Essential for developing secure applications and preparing for security certifications.',
              problemsItSolves: ['Fixing injection vulnerabilities', 'Preventing XSS', 'Improving authentication and session management', 'Correcting security misconfigurations'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Input validation', 'Output encoding', 'Authentication best practices', 'Security misconfiguration fixes'],
              strengths: ['Practical, hands-on guidance', 'Builds secure development skills', 'Prepares for security certifications'],
              limitations: ['Deliberately vulnerable environment, not representative of all real-world scenarios', 'Remediation techniques may differ in production environments'],
              professionalUse: 'Secure development practices, vulnerability remediation, security certifications.',
              comparisonWithSimilar: 'Snyk, OWASP guidelines, and secure coding practices provide similar remediation guidance. WebGoat provides a hands-on, educational environment.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Remediate an injection vulnerability',
                  description: 'Use the provided guidance to add input validation and output encoding for an identified injection flaw in WebGoat.',
                  purpose: 'Learn to remediate injection vulnerabilities.',
                },
                {
                  step: 2,
                  title: 'Remediate an XSS vulnerability',
                  description: 'Apply output encoding techniques for an identified XSS vulnerability in WebGoat.',
                  purpose: 'Learn to remediate XSS vulnerabilities.',
                },
              ],
              expectedObservations: [
                'Input validation and output encoding are applied for the injection flaw.',
                'Output encoding techniques are applied for the XSS vulnerability.',
              ],
            },
            independentPractice: {
              task: 'Practice remediation for at least three different vulnerability categories identified in WebGoat, such as input validation for injection, output encoding for XSS, and authentication best practices for broken authentication.',
              hints: [
                'Use the provided guidance for each category.',
                'Focus on input validation, output encoding, and authentication best practices.',
              ],
            },
            verification: {
              criteria: [
                'You can apply remediation techniques for at least three vulnerability categories.',
              ],
              howToCheck: 'Practice remediation for three categories and verify the changes are applied in the WebGoat application.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to apply defense-in-depth; relying on a single remediation technique.',
                whyItOccurs: 'A single technique may not be sufficient; defense-in-depth involves multiple layers of security.',
                howToAvoid: 'Apply multiple remediation techniques for each vulnerability category.',
              },
              {
                mistake: 'Failing to test the remediation; ensuring the fix does not break application functionality.',
                whyItOccurs: 'Remediation changes may break application functionality if not tested properly.',
                howToAvoid: 'Always test the application after applying remediation to ensure functionality is preserved.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What are the key remediation techniques for OWASP Top 10 vulnerabilities?',
                'Why is defense-in-depth important?',
                'Why is testing remediation important?',
              ],
              answers: [
                'Key techniques include input validation, output encoding, authentication best practices, and security misconfiguration fixes.',
                'Defense-in-depth involves multiple layers of security to protect against various attack vectors.',
                'Testing ensures that the fix does not break application functionality and that the vulnerability is truly remediated.',
              ],
            },
            notesPrompt: 'Document the remediation techniques applied for each category, any testing performed, and the results. Note any challenges encountered and lessons learned about secure development practices.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-04-04-04',
            title: 'OWASP Top 10 Summary and Review',
            moduleId: 'module-04-04-01',
            toolId: 'tool-04-04',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Review the OWASP Top 10 vulnerabilities identified in WebGoat.',
              'Understand the overall security posture of the application.',
              'Reflect on learning goals and future study areas.',
            ],
            theory: 'The OWASP Top 10 provides a comprehensive framework for understanding the most critical web application security risks. Reviewing the vulnerabilities identified in WebGoat helps consolidate learning and identify areas for future study. This lesson provides a summary of the vulnerabilities found, their impact, and the remediation techniques applied, along with guidance on next steps for continued learning in web application security.',
            toolOverview: {
              whatItIs: 'OWASP Top 10 summary and review.',
              whyItExists: 'Provides a comprehensive review of the vulnerabilities identified, helping to consolidate learning and plan future study in web application security.',
              problemsItSolves: ['Consolidating learning', 'Identifying areas for future study', 'Providing a framework for continued education'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Vulnerability summary', 'Impact assessment', 'Future study guidance'],
              strengths: ['Comprehensive summary', 'Guides future learning', 'Consolidates education experience'],
              limitations: ['Deliberately vulnerable environment, not representative of all real-world scenarios'],
              professionalUse: 'Web application security education, course completion, continued learning planning.',
              comparisonWithSimilar: 'Course completion exams and surveys provide similar consolidation. WebGoat provides a long-standing, practical review experience.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Review the OWASP Top 10 vulnerabilities identified',
                  description: 'Navigate to the WebGoat lessons menu and review the list of identified vulnerabilities, their status, and the remediation techniques applied.',
                  purpose: 'Learn to review the identified vulnerabilities.',
                },
                {
                  step: 2,
                  title: 'Reflect on learning goals',
                  description: 'Consider the learning goals achieved, areas of strength, and areas for future study in web application security.',
                  purpose: 'Learn to reflect on learning goals.',
                },
              ],
              expectedObservations: [
                'The vulnerabilities identified are reviewed with their status and remediation.',
                'Learning goals and future study areas are identified.',
              ],
            },
            independentPractice: {
              task: 'Review the identified vulnerabilities, reflect on the learning goals achieved, and identify at least three areas for future study in web application security (e.g., advanced penetration testing, secure coding practices, security certifications).',
              hints: [
                'Consider the OWASP Top 10 categories you found most challenging or interesting.',
                'Review the remediation techniques applied and identify areas for deeper study.',
              ],
            },
            verification: {
              criteria: [
                'You can review the identified vulnerabilities.',
                'You can identify at least three areas for future study.',
              ],
              howToCheck: 'Review the vulnerabilities and identify three future study areas, verifying the correct approach.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to identify specific areas for future study; general statements like \"learn more about security\" are too vague.',
                whyItOccurs: 'Without specific goals, continued learning may be directionless.',
                howToAvoid: 'Identify specific topics, technologies, or certifications to pursue.',
              },
              {
                mistake: 'Failing to connect the WebGoat experience to real-world application; the skills should be connected to real-world scenarios.',
                whyItOccurs: 'The skills learned in a deliberately vulnerable environment should be connected to real-world application.',
                howToAvoid: 'Connect the learned skills to real-world web application security scenarios and career goals.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What were the key learning goals achieved?',
                'What are three areas for future study in web application security?',
                'How does the WebGoat experience connect to real-world application?',
              ],
              answers: [
                'Key learning goals may include understanding the OWASP Top 10, practicing vulnerability identification and remediation, and gaining hands-on experience with a vulnerable application.',
                'Three areas for future study may include advanced penetration testing, secure coding practices, and industry-recognized security certifications (e.g., OSCP, CISSP).',
                'The WebGoat experience connects to real-world application by providing foundational skills in vulnerability identification, remediation techniques, and understanding the OWASP Top 10, which are applicable to real-world web application security assessment and remediation.',
              ],
            },
            notesPrompt: 'Document the learning goals achieved, areas of strength, and at least three areas for future study in web application security. Connect the WebGoat experience to real-world application and career goals.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
        ],
      },
    ],
    order: 4,
  },
  {
    id: 'tool-04-05',
    name: 'OWASP Juice Shop',
    description: 'Popular deliberately vulnerable web application. Modern stack for learning web security concepts and testing techniques.',
    domainId: 'domain-04',
    category: 'Education',
    difficulty: 'Beginner',
    estimatedSessions: 6,
    modules: [
      {
        id: 'module-04-05-01',
        title: 'Juice Shop Fundamentals',
        description: 'Introduction to OWASP Juice Shop and basic vulnerability exploration.',
        lessons: [
          {
            id: 'lesson-04-05-01',
            title: 'Juice Shop Fundamentals',
            moduleId: 'module-04-05-01',
            toolId: 'tool-04-05',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Familiarize yourself with the OWASP Juice Shop application.',
              'Understand the purpose of the Juice Shop as an educational tool.',
              'Identify the OWASP Top 10 vulnerabilities mapped to the application.',
            ],
            theory: 'OWASP Juice Shop is a deliberately vulnerable web application designed for educational purposes. It maps to the OWASP Top 10, providing a safe, controlled environment to learn about common web application vulnerabilities. The application includes lessons on injection, broken authentication, sensitive data exposure, and other categories, allowing users to practice identifying and remediating vulnerabilities.',
            toolOverview: {
              whatItIs: 'OWASP Juice Shop is a deliberately vulnerable web application.',
              whyItExists: 'Provides a safe, controlled environment for learning about web application vulnerabilities. Essential for education and training in web application security.',
              problemsItSolves: ['Learning web vulnerability identification', 'Practicing remediation techniques', 'Understanding the OWASP Top 10'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Deliberate vulnerabilities mapped to OWASP Top 10', 'Interactive lessons', 'Progress tracking'],
              strengths: ['Educational focus', 'Maps to OWASP Top 10', 'Safe and controlled environment'],
              limitations: ['Deliberately vulnerable, not suitable for production use', 'May not represent all real-world scenarios'],
              professionalUse: 'Web application security education, training, teaching, vulnerability research.',
              comparisonWithSimilar: 'DVWA (Damn Vulnerable Web App) and WebGoat provide similar educational environments. Juice Shop is noted for its modern stack and active maintenance.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Access OWASP Juice Shop',
                  description: 'Start OWASP Juice Shop (typically via `npm start` or a provided Docker container) and access the application at http://localhost:3000.',
                  purpose: 'Learn to access the application.',
                },
                {
                  step: 2,
                  title: 'Explore the application',
                  description: 'Navigate through the Juice Shop application, noting the various features and functionalities.',
                  purpose: 'Learn to explore the application.',
                },
                {
                  step: 3,
                  title: 'Identify OWASP Top 10 mappings',
                  description: 'Use the Juice Shop\'s \"Vulnerabilities\" page to view the mapped OWASP Top 10 vulnerabilities and their status.',
                  purpose: 'Learn to identify the OWASP Top 10 mappings.',
                },
              ],
              expectedObservations: [
                'The application starts and is accessible at the default URL.',
                'The application includes various features such as a shopping cart, user authentication, and product search.',
                'The application is accessible at http://localhost:3000.',
                'The \"Vulnerabilities\" page lists the OWASP Top 10 mappings.',
              ],
            },
            independentPractice: {
              task: 'Start OWASP Juice Shop, navigate the application, and view the \"Vulnerabilities\" page to see the mapped OWASP Top 10 vulnerabilities.',
              hints: [
                'Start the application using `npm start` or the provided Docker command.',
                'Access the application at http://localhost:3000.',
              ],
            },
            verification: {
              criteria: [
                'You can access OWASP Juice Shop.',
                'You can view the OWASP Top 10 mappings.',
              ],
              howToCheck: 'Start the application, navigate, and view the vulnerabilities page, verifying the correct mappings are displayed.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to start the application; Juice Shop requires Node.js and npm.',
                whyItOccurs: 'Juice Shop is a Node.js application that must be started before use.',
                howToAvoid: 'Ensure Node.js and npm are installed, then start the application using `npm start`.',
              },
              {
                mistake: 'Overlooking the \"Vulnerabilities\" page; it is key to the educational value.',
                whyItOccurs: 'The main interface focuses on shopping features, but the \"Vulnerabilities\" page is essential for learning.',
                howToAvoid: 'Always navigate to the \"Vulnerabilities\" page after starting the application.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you start OWASP Juice Shop?',
                'What is the purpose of the \"Vulnerabilities\" page?',
                'What does the OWASP Top 10 mapping provide?',
              ],
              answers: [
                'Start using `npm start` or the provided Docker command.',
                'The \"Vulnerabilities\" page lists the OWASP Top 10 vulnerabilities mapped to the application, providing the educational focus.',
                'The mapping provides a structured learning path through the OWASP Top 10.',
              ],
            },
            notesPrompt: 'Document the application startup, the observed features, and the identified OWASP Top 10 mappings. Note any vulnerabilities that are particularly relevant or surprising.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-04-05-02',
            title: 'Vulnerability Categories and Lessons',
            moduleId: 'module-04-05-01',
            toolId: 'tool-04-05',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Identify the OWASP Top 10 vulnerability categories present in Juice Shop.',
              'Understand the symptoms and risks of each category.',
              'Practice basic remediation techniques for each category.',
            ],
            theory: 'The OWASP Top 10 represents the most critical web application security risks, including injection, broken authentication, sensitive data exposure, XML External Entity (XXE), broken access control, security misconfiguration, cross-site scripting (XSS), insecure deserialization, using components with known vulnerabilities, and identification and authentication failures. Juice Shop maps these categories to its features, allowing users to identify and practice remediation of each type.',
            toolOverview: {
              whatItIs: 'OWASP Top 10 vulnerability identification in Juice Shop.',
              whyItExists: 'Provides a structured framework for understanding and identifying the most critical web application vulnerabilities. Essential for education and training.',
              problemsItSolves: ['Understanding the most critical risks', 'Structured learning path', 'Guided remediation practice'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['OWASP Top 10 mapping', 'Vulnerability status indicators', 'Remediation guidance'],
              strengths: ['Structured learning path', 'Maps to industry-standard framework', 'Guided remediation practice'],
              limitations: ['Deliberately vulnerable environment, not representative of all real-world scenarios', 'May not cover all OWASP Top 10 categories equally'],
              professionalUse: 'Web application security education, training, vulnerability research.',
              comparisonWithSimilar: 'OWASP WebGoat and DVWA provide similar structured learning paths. Juice Shop is noted for its modern stack and active maintenance.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'View the OWASP Top 10 vulnerabilities',
                  description: 'Navigate to the Juice Shop lessons menu and view the OWASP Top 10 vulnerabilities mapped to the application.',
                  purpose: 'Learn to identify the vulnerability categories.',
                },
                {
                  step: 2,
                  title: 'Practice basic remediation',
                  description: 'Use the hints and guidance provided in Juice Shop to practice basic remediation techniques for identified categories.',
                  purpose: 'Learn to practice remediation.',
                },
              ],
              expectedObservations: [
                'The lessons menu includes the OWASP Top 10 vulnerabilities with their status.',
                'Hints and guidance are provided for remediation practice.',
              ],
            },
            independentPractice: {
              task: 'Navigate to the lessons menu and identify the OWASP Top 10 categories present. Then practice basic remediation for one category, such as input validation for injection flaws.',
              hints: [
                'Use the lessons menu to see the list of mapped categories.',
                'Use the provided hints for remediation practice.',
              ],
            },
            verification: {
              criteria: [
                'You can identify the OWASP Top 10 categories present.',
                'You can practice basic remediation for one category.',
              ],
              howToCheck: 'Navigate to the lessons menu and identify the categories, then practice remediation for one category.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to access the lessons menu; the main interface may not immediately show the OWASP mappings.',
                whyItOccurs: 'The main interface focuses on lessons, but the mappings are in the lessons menu.',
                howToAvoid: 'Always check the lessons menu after starting the application.',
              },
              {
                mistake: 'Failing to understand the difference between the category name and the specific instance (e.g., \"reflected XSS\" vs. general XSS).',
                whyItOccurs: 'The lessons menu provides specific instance names mapped to the Top 10 categories.',
                howToAvoid: 'Read the provided descriptions and guidance for each listed vulnerability.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What are the OWASP Top 10 vulnerability categories present in Juice Shop?',
                'How does Juice Shop help practice remediation?',
                'What is the significance of the OWASP Top 10?',
              ],
              answers: [
                'The OWASP Top 10 includes injection, broken authentication, sensitive data exposure, XXE, broken access control, security misconfiguration, XSS, insecure deserialization, using components with known vulnerabilities, and identification and authentication failures.',
                'Juice Shop provides a safe environment to identify and practice remediation of these categories, with hints and guidance.',
                'The OWASP Top 10 represents the most critical web application security risks, widely recognized and used for security education and assessment.',
              ],
            },
            notesPrompt: 'Document the identified OWASP Top 10 categories, their status, and any remediation practice performed. Note any categories that were particularly easy or difficult to identify or remediate.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-04-05-03',
            title: 'Remediation Techniques',
            moduleId: 'module-04-05-01',
            toolId: 'tool-04-05',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Apply remediation techniques for OWASP Top 10 vulnerabilities identified in Juice Shop.',
              'Understand the importance of input validation, output encoding, and authentication best practices.',
              'Practice remediation for at least three different vulnerability categories.',
            ],
            theory: 'Remediation techniques for OWASP Top 10 vulnerabilities include input validation to prevent injection, output encoding to prevent XSS, proper authentication and session management to address broken authentication, and security misconfiguration fixes. Each category requires specific techniques, and practicing remediation in a controlled environment like Juice Shop builds the skills needed for real-world applications.',
            toolOverview: {
              whatItIs: 'Remediation techniques for OWASP Top 10 vulnerabilities.',
              whyItExists: 'Provides practical guidance for fixing the most critical web application vulnerabilities. Essential for developing secure applications and preparing for security certifications.',
              problemsItSolves: ['Fixing injection vulnerabilities', 'Preventing XSS', 'Improving authentication and session management', 'Correcting security misconfigurations'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Input validation', 'Output encoding', 'Authentication best practices', 'Security misconfiguration fixes'],
              strengths: ['Practical, hands-on guidance', 'Builds secure development skills', 'Prepares for security certifications'],
              limitations: ['Deliberately vulnerable environment, not representative of all real-world scenarios', 'Remediation techniques may differ in production environments'],
              professionalUse: 'Secure development practices, vulnerability remediation, security certifications.',
              comparisonWithSimilar: 'Snyk, OWASP guidelines, and secure coding practices provide similar remediation guidance. Juice Shop provides a hands-on, educational environment.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Remediate an injection vulnerability',
                  description: 'Use the provided guidance to add input validation and output encoding for an identified injection flaw in Juice Shop.',
                  purpose: 'Learn to remediate injection vulnerabilities.',
                },
                {
                  step: 2,
                  title: 'Remediate an XSS vulnerability',
                  description: 'Apply output encoding techniques for an identified XSS vulnerability in Juice Shop.',
                  purpose: 'Learn to remediate XSS vulnerabilities.',
                },
              ],
              expectedObservations: [
                'Input validation and output encoding are applied for the injection flaw.',
                'Output encoding techniques are applied for the XSS vulnerability.',
              ],
            },
            independentPractice: {
              task: 'Practice remediation for at least three different vulnerability categories identified in Juice Shop, such as input validation for injection, output encoding for XSS, and authentication best practices for broken authentication.',
              hints: [
                'Use the provided guidance for each category.',
                'Focus on input validation, output encoding, and authentication best practices.',
              ],
            },
            verification: {
              criteria: [
                'You can apply remediation techniques for at least three vulnerability categories.',
              ],
              howToCheck: 'Practice remediation for three categories and verify the changes are applied in the Juice Shop application.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to apply defense-in-depth; relying on a single remediation technique.',
                whyItOccurs: 'A single technique may not be sufficient; defense-in-depth involves multiple layers of security.',
                howToAvoid: 'Apply multiple remediation techniques for each vulnerability category.',
              },
              {
                mistake: 'Failing to test the remediation; ensuring the fix does not break application functionality.',
                whyItOccurs: 'Remediation changes may break application functionality if not tested properly.',
                howToAvoid: 'Always test the application after applying remediation to ensure functionality is preserved.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What are the key remediation techniques for OWASP Top 10 vulnerabilities?',
                'Why is defense-in-depth important?',
                'Why is testing remediation important?',
              ],
              answers: [
                'Key techniques include input validation, output encoding, authentication best practices, and security misconfiguration fixes.',
                'Defense-in-depth involves multiple layers of security to protect against various attack vectors.',
                'Testing ensures that the fix does not break application functionality and that the vulnerability is truly remediated.',
              ],
            },
            notesPrompt: 'Document the remediation techniques applied for each category, any testing performed, and the results. Note any challenges encountered and lessons learned about secure development practices.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-04-05-04',
            title: 'OWASP Top 10 Summary and Review',
            moduleId: 'module-04-05-01',
            toolId: 'tool-04-05',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Review the OWASP Top 10 vulnerabilities identified in Juice Shop.',
              'Understand the overall security posture of the application.',
              'Reflect on learning goals and future study areas.',
            ],
            theory: 'The OWASP Top 10 provides a comprehensive framework for understanding the most critical web application security risks. Reviewing the vulnerabilities identified in Juice Shop helps consolidate learning and identify areas for future study. This lesson provides a summary of the vulnerabilities found, their impact, and the remediation techniques applied, along with guidance on next steps for continued learning in web application security.',
            toolOverview: {
              whatItIs: 'OWASP Top 10 summary and review.',
              whyItExists: 'Provides a comprehensive review of the vulnerabilities identified, helping to consolidate learning and plan future study in web application security.',
              problemsItSolves: ['Consolidating learning', 'Identifying areas for future study', 'Providing a framework for continued education'],
              domainBelongsTo: 'Web Application Security',
              majorFeatures: ['Vulnerability summary', 'Impact assessment', 'Future study guidance'],
              strengths: ['Comprehensive summary', 'Guides future learning', 'Consolidates education experience'],
              limitations: ['Deliberately vulnerable environment, not representative of all real-world scenarios'],
              professionalUse: 'Web application security education, course completion, continued learning planning.',
              comparisonWithSimilar: 'Course completion exams and surveys provide similar consolidation. Juice Shop offers a long-standing, practical review experience.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Review the OWASP Top 10 vulnerabilities identified',
                  description: 'Navigate to the Juice Shop \"Vulnerabilities\" page and review the list of identified vulnerabilities, their status, and the remediation techniques applied.',
                  purpose: 'Learn to review the identified vulnerabilities.',
                },
                {
                  step: 2,
                  title: 'Reflect on learning goals',
                  description: 'Consider the learning goals achieved, areas of strength, and areas for future study in web application security.',
                  purpose: 'Learn to reflect on learning goals.',
                },
              ],
              expectedObservations: [
                'The vulnerabilities identified are reviewed with their status and remediation.',
                'Learning goals and future study areas are identified.',
              ],
            },
            independentPractice: {
              task: 'Review the identified vulnerabilities, reflect on the learning goals achieved, and identify at least three areas for future study in web application security (e.g., advanced penetration testing, secure coding practices, security certifications).',
              hints: [
                'Consider the OWASP Top 10 categories you found most challenging or interesting.',
                'Review the remediation techniques applied and identify areas for deeper study.',
              ],
            },
            verification: {
              criteria: [
                'You can review the identified vulnerabilities.',
                'You can identify at least three areas for future study.',
              ],
              howToCheck: 'Review the vulnerabilities and identify three future study areas, verifying the correct approach.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to identify specific areas for future study; general statements like \"learn more about security\" are too vague.',
                whyItOccurs: 'Without specific goals, continued learning may be directionless.',
                howToAvoid: 'Identify specific topics, technologies, or certifications to pursue.',
              },
              {
                mistake: 'Failing to connect the Juice Shop experience to real-world application; the skills should be connected to real-world scenarios.',
                whyItOccurs: 'The skills learned in a deliberately vulnerable environment should be connected to real-world application.',
                howToAvoid: 'Connect the learned skills to real-world web application security scenarios and career goals.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What were the key learning goals achieved?',
                'What are three areas for future study in web application security?',
                'How does the Juice Shop experience connect to real-world application?',
              ],
              answers: [
                'Key learning goals may include understanding the OWASP Top 10, practicing vulnerability identification and remediation, and gaining hands-on experience with a vulnerable application.',
                'Three areas for future study may include advanced penetration testing, secure coding practices, and industry-recognized security certifications (e.g., OSCP, CISSP).',
                'The Juice Shop experience connects to real-world application by providing foundational skills in vulnerability identification, remediation techniques, and understanding the OWASP Top 10, which are applicable to real-world web application security assessment and remediation.',
              ],
            },
            notesPrompt: 'Document the learning goals achieved, areas of strength, and at least three areas for future study in web application security. Connect the Juice Shop experience to real-world application and career goals.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
        ],
      },
    ],
    order: 5,
  },
  {
    id: 'tool-04-06',
    name: 'Postman',
    description: 'API testing and development platform. Send requests, test endpoints, automate API validation, and examine JSON responses.',
    domainId: 'domain-04',
    category: 'API Testing',
    difficulty: 'Intermediate',
    estimatedSessions: 7,
    modules: [],
    order: 6,
  },
  {
    id: 'tool-04-07',
    name: 'JWT.io',
    description: 'JWT debugging and verification tool. Decode, verify, and generate JSON Web Tokens to understand token structure and security considerations.',
    domainId: 'domain-04',
    category: 'Authentication',
    difficulty: 'Intermediate',
    estimatedSessions: 4,
    modules: [],
    order: 7,
  },
  {
    id: 'tool-04-08',
    name: 'OWASP documentation',
    description: 'Official OWASP resources including Top 10, cheat sheets, and guidelines. Reference material for web security best practices.',
    domainId: 'domain-04',
    category: 'Reference',
    difficulty: 'Beginner',
    estimatedSessions: 3,
    modules: [],
    order: 8,
  },
]

// Domain 05 Tools
domain05.tools = [
  {
    id: 'tool-05-01',
    name: 'Greenbone / OpenVAS',
    description: 'Open source vulnerability scanner. Comprehensive vulnerability assessment and management.',
    domainId: 'domain-05',
    category: 'Scanning',
    color: '#3b82f6',
    difficulty: 'Advanced',
    estimatedSessions: 10,
    modules: [
      {
        id: 'module-05-01-01',
        title: 'Greenbone / OpenVAS Fundamentals',
        description: 'Introduction to Greenbone and OpenVAS and basic setup.',
        lessons: [
          {
            id: 'lesson-05-01-01',
            title: 'Greenbone / OpenVAS Fundamentals',
            moduleId: 'module-05-01-01',
            toolId: 'tool-05-01',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Familiarize yourself with the Greenbone / OpenVAS interface.',
              'Understand the relationship between Greenbone and OpenVAS.',
              'Perform basic setup and configuration of Greenbone / OpenVAS.',
            ],
            theory: 'Greenbone / OpenVAS is an open-source vulnerability scanner and compliance testing framework. It provides comprehensive vulnerability assessment capabilities, including credentialed and unauthenticated scanning, configuration checking, and compliance testing. The framework consists of the Greenbone Management Console (GMB) and the OpenVAS scanner (GVD). Understanding the architecture and relationship between components is essential for effective vulnerability assessment.',
            toolOverview: {
              whatItIs: 'Greenbone / OpenVAS is an open-source vulnerability scanner and compliance testing framework.',
              whyItExists: 'Provides a cost-effective, open-source solution for comprehensive vulnerability assessment. Essential for organizations seeking enterprise-grade vulnerability scanning without commercial scanner licensing costs.',
              problemsItSolves: ['Identifying vulnerabilities in network assets', 'Configuration checking and compliance testing', 'Providing detailed vulnerability reports'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['Credentialed and unauthenticated scanning', 'Configuration checking', 'Compliance testing (e.g., CIS-CAT)', 'Detailed report generation'],
              strengths: ['Open-source and cost-effective', 'Comprehensive vulnerability coverage', 'Extensive CVE coverage', 'Integration with OpenSCAP'],
              limitations: ['May require more configuration for enterprise-grade features', 'Performance may be slow on large networks', 'Interface and configuration can be complex for first-time users'],
              professionalUse: 'Vulnerability assessment, compliance testing, penetration testing, security auditing.',
              comparisonWithSimilar: 'Nessus, Qualys, and Rapid7 provide similar capabilities with commercial support and additional features. Greenbone / OpenVAS offers a powerful open-source alternative.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Access Greenbone / OpenVAS interface',
                  description: 'Access the Greenbone Management Console (typically via https://localhost:9392) or the OpenVAS web interface.',
                  purpose: 'Learn to access the Greenbone / OpenVAS interface.',
                },
                {
                  step: 2,
                  title: 'Configure a basic scan',
                  description: 'Use the setup wizard to configure a scan of the target network, including selecting the appropriate scan configuration.',
                  purpose: 'Learn to configure a basic scan.',
                },
              ],
              expectedObservations: [
                'The interface loads successfully and provides access to scan configuration.',
                'The setup wizard guides users through the scan configuration process.',
              ],
            },
            independentPractice: {
              task: 'Access the Greenbone / OpenVAS interface, use the setup wizard to configure a scan of a test target, and view the scan configuration.',
              hints: [
                'Use default credentials if setting up locally.',
                'The default Greenbone port is 9392.',
              ],
            },
            verification: {
              criteria: [
                'You can access the Greenbone / OpenVAS interface.',
                'You can configure a basic scan using the setup wizard.',
              ],
              howToCheck: 'Access the interface, use the setup wizard to configure a scan, and verify the configuration is saved.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to configure the Greenbone feed; OpenVAS requires up-to-date vulnerability feeds.',
                whyItOccurs: 'Without updated feeds, the scanner may not detect the latest vulnerabilities.',
                howToAvoid: 'Regularly update the Greenbone feed or OpenVAS feed via the management console.',
              },
              {
                mistake: 'Overlooking the need for target network configuration; the scan may not include the desired assets.',
                whyItOccurs: 'The scan configuration must define the target network range or specific hosts.',
                howToAvoid: 'Always define the target network or hosts before running a scan.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is Greenbone / OpenVAS and how is it related?',
                'What are the main components of the Greenbone / OpenVAS framework?',
                'What are the strengths of using Greenbone / OpenVAS for vulnerability assessment?',
              ],
              answers: [
                'Greenbone / OpenVAS is an open-source vulnerability scanner and compliance testing framework.',
                'The framework consists of the Greenbone Management Console (GMB) and the OpenVAS scanner (GVD).',
                'Strengths include being open-source, comprehensive coverage, extensive CVE coverage, and OpenSCAP integration.',
              ],
            },
            notesPrompt: 'Document the Greenbone / OpenVAS interface setup, the relationship between components, and any initial configuration steps performed. Note any differences from commercial vulnerability scanners you have used.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-05-01-02',
            title: 'Configuring and Running Vulnerability Scans',
            moduleId: 'module-05-01-01',
            toolId: 'tool-05-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Configure vulnerability scans in Greenbone / OpenVAS.',
              'Select target hosts and scan configurations for comprehensive coverage.',
              'Initiate and monitor vulnerability scans.',
            ],
            theory: 'Configuring vulnerability scans in Greenbone / OpenVAS involves defining the target hosts, selecting the appropriate scan configuration (which determines the depth and type of checks), and initiating the scan. The scan configuration controls factors such as credentialed scanning, configuration checking, and compliance testing. Understanding how to properly configure scans is essential for comprehensive vulnerability assessment.',
            toolOverview: {
              whatItIs: 'Vulnerability scan configuration in Greenbone / OpenVAS.',
              whyItExists: 'Allows security analysts to define what to scan and how deeply, ensuring comprehensive coverage while managing scan duration and resource usage. Essential for tailored vulnerability assessments.',
              problemsItSolves: ['Defining target assets for scanning', 'Selecting the appropriate scan depth', 'Configuring credentialed vs. unauthenticated scanning'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['Target selection', 'Scan configuration profiles', 'Credentialed scanning setup', 'Schedule and repeat scans'],
              strengths: ['Fine-grained control over scan scope and depth', 'Credentialed scanning for accurate vulnerability detection', 'Scheduled and repeatable scans'],
              limitations: ['Scan duration can be long for large networks', 'Misconfigured targets may result in incomplete coverage', 'Credential setup may require additional configuration'],
              professionalUse: 'Vulnerability assessment, targeted scanning, scheduled repeatable scans, comprehensive coverage.',
              comparisonWithSimilar: 'Nessus, Qualys, and Rapid7 provide similar scan configuration capabilities. Greenbone / OpenVAS offers fine-grained control within an open-source framework.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Select target hosts',
                  description: 'Define the target network range or specific hosts for the scan in the scan configuration.',
                  purpose: 'Learn to select target hosts.',
                },
                {
                  step: 2,
                  title: 'Initiate the scan',
                  description: 'Use the scan interface to initiate the vulnerability scan with the selected configuration.',
                  purpose: 'Learn to initiate a vulnerability scan.',
                },
              ],
              expectedObservations: [
                'The target hosts are defined in the scan configuration.',
                'The scan is initiated and progress can be monitored in the interface.',
              ],
            },
            independentPractice: {
              task: 'Configure a vulnerability scan for a test network range, select the appropriate scan configuration, and initiate the scan to monitor its progress.',
              hints: [
                'Use the predefined scan configurations (e.g., "Full and fast") as a starting point.',
                'Define the target IP range or specific host IPs in the scan configuration.',
              ],
            },
            verification: {
              criteria: [
                'You can define target hosts for a vulnerability scan.',
                'You can initiate a vulnerability scan with the selected configuration.',
              ],
              howToCheck: 'Define target hosts in the scan configuration and initiate the scan, verifying the scan starts and progress is visible.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to define the target scope; the scan may default to localhost or an empty range.',
                whyItOccurs: 'Without defined targets, the scan may not include the desired assets, leading to incomplete coverage.',
                howToAvoid: 'Always explicitly define the target network range or specific hosts before initiating a scan.',
              },
              {
                mistake: 'Selecting a scan configuration that is too deep for the environment; may cause performance issues or service disruptions.',
                whyItOccurs: 'Deep scan configurations include many checks that may impact target system performance or availability.',
                howToAvoid: 'Start with lighter scan configurations and increase depth gradually based on the environment\'s tolerance.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you define target hosts in Greenbone / OpenVAS?',
                'What scan configuration options are available?',
                'How do you balance scan depth with system performance?',
              ],
              answers: [
                'Target hosts are defined in the scan configuration, specifying IP ranges or individual host IPs.',
                'Scan configuration profiles determine the depth and type of checks (e.g., full and fast, credentialed, configuration checking).',
                'Start with lighter configurations and increase depth gradually based on the environment\'s tolerance for scan-related load.',
              ],
            },
            notesPrompt: 'Document the target host configuration, the scan configuration selected, and the scan progress observations. Note any performance considerations and the approach taken for target definition.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-05-01-03',
            title: 'Interpreting Scan Results',
            moduleId: 'module-05-01-01',
            toolId: 'tool-05-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Interpret vulnerability scan results in Greenbone / OpenVAS.',
              'Understand severity ratings and vulnerability classifications.',
              'Prioritize vulnerabilities based on risk and business impact.',
            ],
            theory: 'Greenbone / OpenVAS scan results provide detailed information about identified vulnerabilities, including severity ratings (CVSS-based), affected plugins, affected packages, and remediation guidance. Understanding how to interpret these results is essential for prioritizing remediation efforts and communicating findings to stakeholders.',
            toolOverview: {
              whatItIs: 'Interpreting vulnerability scan results in Greenbone / OpenVAS.',
              whyItExists: 'Provides detailed vulnerability information that enables prioritization and remediation. Essential for translating raw scan data into actionable security insights.',
              problemsItSolves: ['Identifying identified vulnerabilities', 'Understanding severity and risk', 'Prioritizing remediation efforts'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['Severity ratings (CVSS-based)', 'Affected plugin/package identification', 'Remediation guidance', 'Filter and search results'],
              strengths: ['Detailed vulnerability information', 'CVSS-based severity ratings', 'Remediation guidance for each vulnerability'],
              limitations: ['Severity ratings may not reflect business impact', 'Remediation guidance may vary in effectiveness across environments', 'Large scans may produce overwhelming volumes of results'],
              professionalUse: 'Vulnerability prioritization, remediation planning, stakeholder communication, risk assessment.',
              comparisonWithSimilar: 'Nessus, Qualys, and Rapid7 provide similar scan result interpretation. Greenbone / OpenVAS offers open-source flexibility with detailed severity ratings.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'View scan results',
                  description: 'Navigate to the scan results section and view the identified vulnerabilities with their severity ratings.',
                  purpose: 'Learn to view scan results.',
                },
                {
                  step: 2,
                  title: 'Filter by severity',
                  description: 'Use the filter options to focus on high and critical severity vulnerabilities.',
                  purpose: 'Learn to filter results by severity.',
                },
              ],
              expectedObservations: [
                'The scan results display identified vulnerabilities with severity ratings.',
                'The filter options allow focusing on high and critical severity vulnerabilities.',
              ],
            },
            independentPractice: {
              task: 'Run a vulnerability scan, then filter the results to view only high and critical severity vulnerabilities, and review the remediation guidance for each.',
              hints: [
                'Use the filter options in the results interface to select severity levels.',
                'Review the remediation guidance provided for each identified vulnerability.',
              ],
            },
            verification: {
              criteria: [
                'You can view scan results with severity ratings.',
                'You can filter results by severity and review remediation guidance.',
              ],
              howToCheck: 'Run a scan, filter by high/critical severity, and verify the remediation guidance is displayed.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to prioritize vulnerabilities; including all severity levels can overwhelm stakeholders.',
                whyItOccurs: 'Including all vulnerabilities may mask the most critical issues and make remediation planning difficult.',
                howToAvoid: 'Focus on high and critical severity vulnerabilities for executive reports, or provide a comprehensive view for technical teams with prioritization.',
              },
              {
                mistake: 'Overlooking the remediation guidance; the scan identifies vulnerabilities but may not provide complete fix instructions.',
                whyItOccurs: 'Remediation guidance varies in completeness; some may require additional research or vendor coordination.',
                howToAvoid: 'Always review the remediation guidance and supplement with vendor documentation or internal expertise as needed.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you interpret vulnerability scan results in Greenbone / OpenVAS?',
                'What are CVSS-based severity ratings and how are they used?',
                'Why is prioritization important in vulnerability management?',
              ],
              answers: [
                'Scan results include severity ratings based on CVSS, which help prioritize remediation efforts.',
                'CVSS (Common Vulnerability Scoring System) provides a standardized severity score from 0.0 to 10.0.',
                'Prioritization ensures that the most critical vulnerabilities are addressed first, reducing risk efficiently.',
              ],
            },
            notesPrompt: 'Document the scan results, the severity ratings observed, the filtered results, and the remediation guidance reviewed. Note any prioritization decisions and the rationale for stakeholder communication.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-05-01-04',
            title: 'Vulnerability Remediation',
            moduleId: 'module-05-01-01',
            toolId: 'tool-05-01',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Plan vulnerability remediation based on Greenbone / OpenVAS scan results.',
              'Understand remediation strategies for different vulnerability types.',
              'Coordinate remediation efforts with development and operations teams.',
            ],
            theory: 'Vulnerability remediation involves planning and executing fixes for identified vulnerabilities. Strategies vary by vulnerability type (e.g., patching, configuration changes, compensating controls). Coordinating remediation with development and operations teams ensures that fixes are applied correctly and do not disrupt business operations. Understanding remediation strategies is essential for reducing organizational risk.',
            toolOverview: {
              whatItIs: 'Vulnerability remediation planning and coordination.',
              whyItExists: 'Provides a structured approach to fixing identified vulnerabilities and reducing organizational risk. Essential for translating scan findings into actual security improvements.',
              problemsItSolves: ['Planning fixes for identified vulnerabilities', 'Coordinating with development and operations teams', 'Reducing organizational risk through systematic remediation'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['Remediation guidance per vulnerability', 'Coordination workflows', 'Status tracking (open/in progress/closed)'],
              strengths: ['Structured remediation approach', 'Status tracking for tracking progress', 'Coordination workflows for team collaboration'],
              limitations: ['Remediation may require coordination across multiple teams', 'Patching may require testing and validation to avoid service disruptions', 'Some vulnerabilities may require compensating controls rather than direct fixes'],
              professionalUse: 'Vulnerability remediation, cross-team coordination, risk reduction, security improvement.',
              comparisonWithSimilar: 'Nessus, Qualys, and Rapid7 provide similar remediation tracking. Greenbone / OpenVAS offers open-source flexibility with integrated guidance and status tracking.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Select a vulnerability for remediation',
                  description: 'From the scan results, select a high-severity vulnerability and review the remediation guidance.',
                  purpose: 'Learn to select a vulnerability for remediation.',
                },
                {
                  step: 2,
                  title: 'Track remediation status',
                  description: 'Update the vulnerability status to "in progress" and coordinate with the responsible team for remediation.',
                  purpose: 'Learn to track remediation status.',
                },
              ],
              expectedObservations: [
                'The selected vulnerability is identified with remediation guidance.',
                'The status is updated to "in progress" and coordination is initiated.',
              ],
            },
            independentPractice: {
              task: 'From a scan results list, select a high-severity vulnerability, review the remediation guidance, and update the status to "in progress," noting the team responsible for remediation.',
              hints: [
                'Use the status tracking feature to change the vulnerability status.',
                'Add a comment or ticket reference to coordinate with the responsible team.',
              ],
            },
            verification: {
              criteria: [
                'You can select a vulnerability for remediation from scan results.',
                'You can update the remediation status and coordinate with the responsible team.',
              ],
              howToCheck: 'Select a vulnerability, update the status to "in progress," and verify the status change and coordination notes are saved.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to coordinate remediation with relevant teams; fixes may be applied incorrectly or cause service disruptions.',
                whyItOccurs: 'Vulnerability remediation often requires changes to production systems; lack of coordination can lead to unintended consequences.',
                howToAvoid: 'Always coordinate remediation with the responsible development, operations, or system administration teams before applying fixes.',
              },
              {
                mistake: 'Failing to test remediation changes in a staging environment first; patches may break functionality.',
                whyItOccurs: 'Applying patches or configuration changes directly to production without testing may cause service outages or functional issues.',
                howToAvoid: 'Always test remediation changes in a staging or development environment first, and validate that the vulnerability is resolved without introducing new issues.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you plan vulnerability remediation based on scan results?',
                'What are common remediation strategies for different vulnerability types?',
                'Why is coordination with development and operations teams important?',
              ],
              answers: [
                'Remediation planning involves selecting vulnerabilities, reviewing guidance, and coordinating with the responsible teams.',
                'Strategies include patching, configuration changes, and implementing compensating controls.',
                'Coordination ensures that fixes are applied correctly and do not disrupt business operations.',
              ],
            },
            notesPrompt: 'Document the selected vulnerability, the remediation guidance reviewed, the team responsible, and the status update. Note any coordination challenges and lessons learned about remediation planning.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-05-01-05',
            title: 'Advanced Scanning Techniques',
            moduleId: 'module-05-01-01',
            toolId: 'tool-05-01',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Perform advanced vulnerability scanning techniques in Greenbone / OpenVAS.',
              'Configure credentialed scanning, authenticated scanning, and custom policies.',
              'Execute specialized scans for web applications and compliance.',
            ],
            theory: 'Advanced scanning techniques in Greenbone / OpenVAS include credentialed scanning (authenticated vulnerability assessment), authenticated scanning (testing with valid credentials), and custom scan policies tailored to specific environments. Additionally, specialized scans for web applications and compliance frameworks (e.g., CIS-CAT) provide targeted assessment capabilities. Mastering these techniques enables more accurate and comprehensive vulnerability assessment.',
            toolOverview: {
              whatItIs: 'Advanced scanning techniques in Greenbone / OpenVAS.',
              whyItExists: 'Allows security analysts to tailor scanning approaches for specific environments and assessment goals. Essential for comprehensive vulnerability assessment beyond basic unauthenticated scanning.',
              problemsItSolves: ['Credentialed vulnerability assessment', 'Authenticated scanning for internal threats', 'Custom policies for environment-specific needs', 'Web application and compliance-focused scanning'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['Credentialed scanning setup', 'Custom scan policies', 'Web application scanning', 'Compliance scanning (e.g., CIS-CAT)'],
              strengths: ['Tailored scanning for specific environments', 'Accurate credentialed assessment', 'Specialized web application and compliance scanning'],
              limitations: ['Credential setup may require additional configuration', 'Custom policies require understanding of the environment', 'Web application scanning may produce false positives'],
              professionalUse: 'Comprehensive vulnerability assessment, internal threat detection, compliance validation, targeted assessment.',
              comparisonWithSimilar: 'Nessus, Qualys, and Rapid7 provide similar advanced scanning capabilities. Greenbone / OpenVAS offers open-source flexibility with advanced technique support.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Configure credentialed scanning',
                  description: 'Set up credentialed scanning by defining valid credentials (username/password) that the scanner will use to authenticate to target systems.',
                  purpose: 'Learn to configure credentialed scanning.',
                },
                {
                  step: 2,
                  title: 'Run a web application scan',
                  description: 'Use the specialized web application scan configuration to scan a sample web application for common vulnerabilities such as SQL injection and XSS.',
                  purpose: 'Learn to run a web application scan.',
                },
              ],
              expectedObservations: [
                'The credentialed scanning configuration is set up with valid credentials.',
                'The web application scan is initiated and identifies web application vulnerabilities.',
              ],
            },
            independentPractice: {
              task: 'Configure credentialed scanning with test credentials and run a web application scan on a sample target, identifying common web application vulnerabilities.',
              hints: [
                'Use the scanning configuration menu to define credentials and select the web application scan profile.',
                'Use a test target that is safe to scan and does not contain production data.',
              ],
            },
            verification: {
              criteria: [
                'You can configure credentialed scanning with valid credentials.',
                'You can run a web application scan and identify vulnerabilities.',
              ],
              howToCheck: 'Configure credentials, select the web application scan profile, and initiate the scan to verify the identified vulnerabilities.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to properly configure credentials; credentialed scans may fall back to unauthenticated scanning.',
                whyItOccurs: 'If credentials are misconfigured or fail to authenticate, the scan may operate in unauthenticated mode, missing vulnerabilities that require authentication to detect.',
                howToAvoid: 'Test credential connectivity before running a full credentialed scan, and verify that the scanner successfully authenticates to at least one target.',
              },
              {
                mistake: 'Running web application scans against production environments without proper authorization and safety measures.',
                whyItOccurs: 'Web application scans can impact application performance or trigger security controls, potentially disrupting production services.',
                howToAvoid: 'Always test web application scans in staging or development environments first, and ensure proper authorization is obtained for production scans.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you configure credentialed scanning in Greenbone / OpenVAS?',
                'What are the differences between credentialed and unauthenticated scanning?',
                'Why should web application scans be tested in staging environments?',
              ],
              answers: [
                'Credentialed scanning is configured by defining valid username/password credentials in the scan configuration, which the scanner uses to authenticate to target systems.',
                'Credentialed scanning authenticates to target systems and can detect vulnerabilities that require authentication; unauthenticated scanning detects network-level vulnerabilities without authentication.',
                'Web application scans can impact performance or trigger security controls; staging environments are safer for initial testing.',
              ],
            },
            notesPrompt: 'Document the credentialed scanning configuration, the credentials used (note: avoid storing real credentials in documentation), the web application scan configuration, and the vulnerabilities identified. Note any authorization considerations and the environment (staging vs. production).',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
          {
            id: 'lesson-05-01-06',
            title: 'Reporting and Compliance',
            moduleId: 'module-05-01-01',
            toolId: 'tool-05-01',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Generate vulnerability reports from Greenbone / OpenVAS scan results.',
              'Configure reports for compliance requirements (e.g., CIS, PCI-DSS).',
              'Export reports in various formats for stakeholders and auditors.',
            ],
            theory: 'Greenbone / OpenVAS provides report generation capabilities that enable analysts to create detailed vulnerability reports based on scan results. Reports can be configured to meet compliance requirements (e.g., CIS, PCI-DSS) and can be exported in various formats (HTML, PDF, JSON) for stakeholders and auditors. Understanding report configuration is essential for maintaining compliance and communicating security posture to leadership.',
            toolOverview: {
              whatItIs: 'Reporting and compliance configuration in Greenbone / OpenVAS.',
              whyItExists: 'Provides the ability to generate and export security reports for compliance and stakeholder communication. Essential for maintaining regulatory compliance and demonstrating security posture.',
              problemsItSolves: ['Generating compliance reports', 'Communicating security posture to leadership', 'Maintaining audit trails'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['Report templates', 'Compliance frameworks (CIS, PCI-DSS)', 'Export formats (HTML, PDF, JSON)', 'Scheduled reporting'],
              strengths: ['Pre-built compliance report templates', 'Flexible export formats', 'Scheduled reporting for ongoing monitoring'],
              limitations: ['Report customization may require template editing', 'Export formats may lose some interactive scan features', 'Compliance coverage may not include all specific regulatory requirements'],
              professionalUse: 'Compliance reporting, stakeholder communication, audit preparation, security posture demonstration.',
              comparisonWithSimilar: 'Qualys, Rapid7, and Burp Suite provide similar reporting capabilities. Greenbone / OpenVAS offers open-source reporting with compliance template flexibility.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Generate a compliance report',
                  description: 'Use the report generation interface to select a compliance template (e.g., CIS-CAT) and generate a report based on scan results.',
                  purpose: 'Learn to generate a compliance report.',
                },
                {
                  step: 2,
                  title: 'Export the report in a desired format',
                  description: 'Select the desired export format (HTML, PDF, or JSON) and save the report for distribution to stakeholders.',
                  purpose: 'Learn to export reports.',
                },
              ],
              expectedObservations: [
                'The compliance report is generated with the selected template coverage.',
                'The report can be exported in the chosen format and saved for distribution.',
              ],
            },
            independentPractice: {
              task: 'Generate a vulnerability report using a compliance template (e.g., CIS-CAT) and export it in HTML format for review by stakeholders.',
              hints: [
                'Use the report generation menu to select a compliance framework template.',
                'Choose the export format that best suits your audience (HTML for web viewing, PDF for printing, JSON for further analysis).',
              ],
            },
            verification: {
              criteria: [
                'You can generate a compliance report using a template.',
                'You can export the report in a desired format.',
              ],
              howToCheck: 'Generate a report using a template and verify the export format is correct.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to select the appropriate compliance template; reports may not cover required regulatory areas.',
                whyItOccurs: 'Different templates cover different frameworks; selecting the wrong one may result in missing critical compliance areas.',
                howToAvoid: 'Review the available templates and select one that matches your organization\'s compliance requirements.',
              },
              {
                mistake: 'Failing to review the exported report for accuracy before distribution.',
                whyItOccurs: 'Report generation may include errors or incomplete data if not validated.',
                howToAvoid: 'Always review the generated report for accuracy and completeness before sharing with stakeholders or auditors.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you generate a compliance report in Greenbone / OpenVAS?',
                'What export formats are available for reports?',
                'Why is it important to review reports before distribution?',
              ],
              answers: [
                'Reports are generated using pre-built templates for frameworks like CIS, PCI-DSS, and others.',
                'Reports can be exported in HTML, PDF, and JSON formats.',
                'Reviewing ensures that the report accurately reflects the organization\'s security posture and compliance status.',
              ],
            },
            notesPrompt: 'Document the report template selected, the compliance framework covered, the export format chosen, and any observations about the report content. Note any adjustments made for specific stakeholder needs.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
          {
            id: 'lesson-05-01-07',
            title: 'Integration with Other Tools',
            moduleId: 'module-05-01-01',
            toolId: 'tool-05-01',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Integrate Greenbone / OpenVAS with other vulnerability management and SIEM tools.',
              'Exchange vulnerability data via OpenSCAP, XML, or JSON.',
              'Coordinate vulnerability data across platforms for comprehensive risk assessment.',
            ],
            theory: 'Greenbone / OpenVAS can be integrated with other vulnerability management and SIEM tools via open standards such as OpenSCAP, XML, and JSON. Integration enables vulnerability data to be exchanged across platforms, providing a unified view of organizational risk and enabling coordinated remediation efforts. Understanding integration capabilities is essential for incorporating vulnerability assessment into broader security operations.',
            toolOverview: {
              whatItIs: 'Integration with other tools in Greenbone / OpenVAS.',
              whyItExists: 'Provides the ability to exchange vulnerability data across platforms, enabling a unified view of organizational risk and coordinated remediation. Essential for incorporating vulnerability assessment into broader security operations.',
              problemsItSolves: ['Unified view of organizational risk', 'Coordinated remediation across platforms', 'Integration with SIEM and ticketing systems'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['OpenSCAP integration', 'XML/JSON data export', 'API-based integration', 'SIEM connector'],
              strengths: ['Open standards-based integration', 'Unified risk view across platforms', 'Coordinated remediation workflows'],
              limitations: ['Integration setup may require configuration and mapping', 'Data model differences may require field mapping', 'Some platforms may have limited support for open-source scanner outputs'],
              professionalUse: 'Unified vulnerability management, SIEM integration, coordinated remediation, risk assessment across tools.',
              comparisonWithSimilar: 'Commercial scanners provide proprietary integration options. Greenbone / OpenVAS offers open-standard integration via OpenSCAP, XML, and JSON.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Export vulnerability data as OpenSCAP',
                  description: 'Use the OpenVAS export functionality to generate an OpenSCAP XML file containing identified vulnerabilities.',
                  purpose: 'Learn to export vulnerability data as OpenSCAP.',
                },
                {
                  step: 2,
                  title: 'Import data into a SIEM',
                  description: 'Import the generated OpenSCAP XML or JSON data into a SIEM platform for correlated analysis and reporting.',
                  purpose: 'Learn to import data into a SIEM.',
                },
              ],
              expectedObservations: [
                'The OpenSCAP XML or JSON file is generated containing identified vulnerabilities.',
                'The data is imported into the SIEM platform and visible in the correlated analysis interface.',
              ],
            },
            independentPractice: {
              task: 'Export vulnerability data as OpenSCAP XML from Greenbone / OpenVAS, then import the data into a SIEM platform and verify that the vulnerabilities are visible in the correlated analysis interface.',
              hints: [
                'Use the export functionality in the scan results interface to generate OpenSCAP XML.',
                'Use the SIEM\'s import functionality to ingest the XML or JSON data, mapping fields as needed.',
              ],
            },
            verification: {
              criteria: [
                'You can export vulnerability data as OpenSCAP from Greenbone / OpenVAS.',
                'You can import the data into a SIEM and verify the vulnerabilities are visible.',
              ],
              howToCheck: 'Export as OpenSCAP, import into the SIEM, and verify the vulnerabilities are visible in the correlated analysis.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to map data fields between Greenbone / OpenVAS and the target platform; may result in incomplete or inaccurate import.',
                whyItOccurs: 'Different platforms may use different field names and structures for vulnerability data, requiring mapping during import.',
                howToAvoid: 'Review the field structures of both platforms and define mappings before importing, or use standardized formats like OpenSCAP to minimize mapping effort.',
              },
              {
                mistake: 'Overlooking the need for valid OpenSCAP compliance check results; some SIEMs may require specific OpenSCAP check formats.',
                whyItOccurs: 'SIEM platforms may expect specific OpenSCAP check formats or metadata; using incompatible formats may result in import errors or incomplete data.',
                howToAvoid: 'Review the target SIEM\'s import requirements and ensure the OpenSCAP output matches the expected format.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you integrate Greenbone / OpenVAS with other tools?',
                'What open standards support vulnerability data exchange (e.g., OpenSCAP, XML, JSON)?',
                'What should be considered when integrating with a SIEM?',
              ],
              answers: [
                'Integration is supported via OpenSCAP, XML, and JSON exports, enabling vulnerability data exchange across platforms.',
                'OpenSCAP, XML, and JSON are open standards for vulnerability data exchange.',
                'Field mapping may be necessary to align data structures between platforms; using standardized formats like OpenSCAP minimizes mapping effort.',
              ],
            },
            notesPrompt: 'Document the integration approach, the data export format selected, and the import results. Note any field mapping challenges and the effectiveness of the correlated analysis.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
          {
            id: 'lesson-05-01-08',
            title: 'Automation and Orchestration',
            moduleId: 'module-05-01-01',
            toolId: 'tool-05-01',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Automate vulnerability scanning workflows in Greenbone / OpenVAS.',
              'Integrate scanning into CI/CD pipelines for continuous assessment.',
              'Orchestrate remediation workflows with SOAR platforms.',
            ],
            theory: 'Automation and orchestration in Greenbone / OpenVAS enable security teams to integrate vulnerability scanning into CI/CD pipelines for continuous assessment, and orchestrate remediation workflows with SOAR platforms for automated response. Automating repetitive tasks reduces analyst workload and ensures consistent, frequent vulnerability assessment as part of the development lifecycle. Understanding how to integrate scanning into automated workflows is essential for modern DevSecOps practices.',
            toolOverview: {
              whatItIs: 'Automation and orchestration in Greenbone / OpenVAS.',
              whyItExists: 'Enables continuous vulnerability assessment as part of the development lifecycle and orchestrated remediation with SOAR platforms. Essential for scaling SOC operations and incorporating security into DevOps practices.',
              problemsItSolves: ['Reduced analyst workload', 'Faster response to recurring vulnerabilities', 'Consistent assessment as part of CI/CD'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['CI/CD pipeline integration', 'SOAR orchestration', 'Scheduled and recurring scans', 'API-driven automation'],
              strengths: ['Reduced analyst workload', 'Faster response to recurring vulnerabilities', 'Consistent assessment as part of CI/CD'],
              limitations: ['Initial setup and configuration effort', 'Complexity of pipeline and SOAR integration', 'Dependence on integration APIs and workflows'],
              professionalUse: 'DevSecOps, continuous vulnerability assessment, automated remediation, SOC scaling.',
              comparisonWithSimilar: 'Commercial scanners provide pipeline integrations and SOAR orchestration. Greenbone / OpenVAS offers open-source flexibility with API-driven automation capabilities.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Integrate with a CI/CD pipeline',
                  description: 'Configure Greenbone / OpenVAS scanning as a step in a CI/CD pipeline (e.g., using a script or plugin) to perform automated vulnerability assessment on every build.',
                  purpose: 'Learn to integrate with a CI/CD pipeline.',
                },
                {
                  step: 2,
                  title: 'Orchestrate remediation with SOAR',
                  description: 'Configure a SOAR platform to trigger a Greenbone / OpenVAS scan and automatically create remediation tasks when high-severity vulnerabilities are detected.',
                  purpose: 'Learn to orchestrate remediation with SOAR.',
                },
              ],
              expectedObservations: [
                'The CI/CD pipeline integration is configured and performs automated scanning on every build.',
                'The SOAR platform triggers the scan and creates remediation tasks when high-severity vulnerabilities are detected.',
              ],
            },
            independentPractice: {
              task: 'Describe how you would integrate Greenbone / OpenVAS into a CI/CD pipeline for continuous vulnerability assessment, and describe how a SOAR platform could orchestrate remediation workflows based on scan results.',
              hints: [
                'Use API calls or scripts to integrate the scanner into pipeline stages (e.g., post-build, post-deploy).',
                'Use the SOAR platform\'s API to trigger the scanner and configure automated task creation based on severity thresholds.',
              ],
            },
            verification: {
              criteria: [
                'You can describe CI/CD pipeline integration for continuous assessment.',
                'You can describe SOAR orchestration for remediation workflows.',
              ],
              howToCheck: 'Describe the integration approach and the SOAR orchestration steps, verifying the correct approach.',
            },
            commonMistakes: [
              {
                mistake: 'Automating without proper validation; automated scans may have unintended consequences or fail to detect vulnerabilities in the pipeline context.',
                whyItOccurs: 'Pipeline contexts may differ from manual scanning environments, and automated scans may miss context-specific vulnerabilities.',
                howToAvoid: 'Always validate automated scans in a test pipeline before deploying to production, and tune the scan configuration for the pipeline context.',
              },
              {
                mistake: 'Over-automating too quickly; complex assessments may require human decision-making and cannot be fully automated.',
                whyItOccurs: 'Not all vulnerability assessment scenarios are suitable for automation, especially those requiring contextual analysis or business risk evaluation.',
                howToAvoid: 'Start with simple, high-frequency automations (e.g., basic credentialed scans) and gradually expand to more complex automations.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you automate vulnerability scanning workflows in Greenbone / OpenVAS?',
                'How can SOAR platforms orchestrate remediation based on scan results?',
                'What should be considered before automating in a CI/CD pipeline?',
              ],
              answers: [
                'Automation is achieved via API-driven scanning integrated into CI/CD pipeline stages.',
                'SOAR platforms can trigger scans and automatically create remediation tasks based on severity thresholds.',
                'Validate automation in test pipelines; avoid automating complex assessments; start with high-frequency, low-risk automations.',
              ],
            },
            notesPrompt: 'Document the CI/CD pipeline integration approach, the SOAR orchestration steps, and the evaluation findings. Note any challenges encountered and lessons learned about automation and orchestration in the organization.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
        ],
      },
    ],
    order: 1,
  },
  {
    id: 'tool-05-02',
    name: 'Nessus Essentials',
    description: 'Renowned vulnerability scanner. Industry-standard for vulnerability assessment.',
    domainId: 'domain-05',
    category: 'Scanning',
    difficulty: 'Advanced',
    estimatedSessions: 8,
    modules: [
      {
        id: 'module-05-02-01',
        title: 'Nessus Essentials Fundamentals',
        description: 'Introduction to Nessus and basic setup.',
        lessons: [
          {
            id: 'lesson-05-02-01',
            title: 'Nessus Essentials Fundamentals',
            moduleId: 'module-05-02-01',
            toolId: 'tool-05-02',
            level: 'Level 1 — Beginner',
            durationMinutes: 75,
            objectives: [
              'Familiarize yourself with the Nessus interface.',
              'Understand the role of Nessus in vulnerability assessment.',
              'Perform basic installation and configuration of Nessus Essentials.',
            ],
            theory: 'Nessus is a widely-adopted vulnerability scanner developed by Tenable. It is known for its extensive plugin library and ability to identify a wide range of vulnerabilities, from missing patches to configuration issues. Nessus Essentials provides the core functionality of Nessus under a free license, making it accessible for individuals and organizations seeking professional-grade vulnerability scanning without the cost of the full Nessus Pro platform. Understanding the interface and its capabilities is essential for effective vulnerability assessment.',
            toolOverview: {
              whatItIs: 'Nessus is a widely-adopted vulnerability scanner developed by Tenable.',
              whyItExists: 'Provides professional-grade vulnerability scanning capabilities under a free license (Nessus Essentials). Essential for individuals and organizations seeking comprehensive vulnerability assessment without the cost of the commercial platform.',
              problemsItSolves: ['Identifying missing patches and configuration issues', 'Providing extensive plugin-based vulnerability detection', 'Offering accessible professional scanning capabilities'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['Extensive plugin library', 'Credentialed and unauthenticated scanning', 'Policy-based scanning', 'Detailed report generation'],
              strengths: ['Industry-standard scanner', 'Extensive plugin coverage', 'Free Essentials license', 'Comprehensive vulnerability coverage'],
              limitations: ['Essentials license may have feature limitations compared to Nessus Pro', 'Performance may be slow on large networks', 'Plugin subscription may be required for latest vulnerabilities'],
              professionalUse: 'Vulnerability assessment, penetration testing, security auditing, compliance checking.',
              comparisonWithSimilar: 'Greenbone / OpenVAS, Qualys, and Rapid7 provide similar capabilities. Nessus is noted for its extensive plugin library and industry adoption.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Access Nessus interface',
                  description: 'Access the Nessus interface (typically via https://localhost:8834) and log in with the provided credentials.',
                  purpose: 'Learn to access the Nessus interface.',
                },
                {
                  step: 2,
                  title: 'Configure a basic scan',
                  description: 'Use the Nessus setup wizard to configure a scan of the target network, including selecting the appropriate scan template.',
                  purpose: 'Learn to configure a basic scan.',
                },
              ],
              expectedObservations: [
                'The Nessus interface loads successfully and provides access to scan configuration.',
                'The setup wizard guides users through the scan configuration process.',
              ],
            },
            independentPractice: {
              task: 'Access the Nessus interface, use the setup wizard to configure a scan of a test target, and view the scan configuration.',
              hints: [
                'Use default credentials if setting up locally.',
                'The default Nessus port is 8834.',
              ],
            },
            verification: {
              criteria: [
                'You can access the Nessus interface.',
                'You can configure a basic scan using the setup wizard.',
              ],
              howToCheck: 'Access the interface, use the setup wizard to configure a scan, and verify the configuration is saved.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to enable the Nessus feed; the scanner requires up-to-date plugins.',
                whyItOccurs: 'Without updated plugins, the scanner may not detect the latest vulnerabilities.',
                howToAvoid: 'Regularly enable and update the Nessus feed via the interface.',
              },
              {
                mistake: 'Overlooking the need for target network configuration; the scan may not include the desired assets.',
                whyItOccurs: 'The scan configuration must define the target network range or specific hosts.',
                howToAvoid: 'Always define the target network or hosts before running a scan.',
              },
            ],
            knowledgeReview: {
              questions: [
                'What is Nessus and how does Nessus Essentials differ from Nessus Pro?',
                'What are the main features of the Nessus interface?',
                'What are the strengths of using Nessus for vulnerability assessment?',
              ],
              answers: [
                'Nessus is a widely-adopted vulnerability scanner developed by Tenable.',
                'Nessus Essentials provides the core functionality of Nessus under a free license, while Nessus Pro offers additional features and support.',
                'Strengths include being industry-standard, extensive plugin coverage, and free Essentials license.',
              ],
            },
            notesPrompt: 'Document the Nessus interface setup, the scan configuration process, and any initial observations. Note any differences from other vulnerability scanners you have used.',
            sessionDuration: '75',
            difficulty: 'Beginner',
          },
          {
            id: 'lesson-05-02-02',
            title: 'Configuring and Running Vulnerability Scans',
            moduleId: 'module-05-02-01',
            toolId: 'tool-05-02',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Configure vulnerability scans in Nessus.',
              'Select target hosts and scan configurations for comprehensive coverage.',
              'Initiate and monitor vulnerability scans.',
            ],
            theory: 'Configuring vulnerability scans in Nessus involves defining the target hosts, selecting the appropriate scan template (which determines the depth and type of checks), and initiating the scan. Nessus scan templates control factors such as credentialed scanning, plugin selection, and scan depth. Understanding how to properly configure scans is essential for comprehensive vulnerability assessment.',
            toolOverview: {
              whatItIs: 'Vulnerability scan configuration in Nessus.',
              whyItExists: 'Allows security analysts to define what to scan and how deeply, ensuring comprehensive coverage while managing scan duration and resource usage. Essential for tailored vulnerability assessments.',
              problemsItSolves: ['Defining target assets for scanning', 'Selecting the appropriate scan template', 'Configuring credentialed vs. unauthenticated scanning'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['Scan template selection', 'Target selection', 'Credentialed scanning setup', 'Scan pause and resume'],
              strengths: ['Pre-configured scan templates for common scenarios', 'Fine-grained control over scan scope and depth', 'Scan pause and resume capabilities'],
              limitations: ['Template selection may require understanding of plugin coverage', 'Misconfigured targets may result in incomplete coverage', 'Scan duration can be long for large networks'],
              professionalUse: 'Vulnerability assessment, targeted scanning, scheduled repeatable scans, comprehensive coverage.',
              comparisonWithSimilar: 'Greenbone / OpenVAS, Qualys, and Rapid7 provide similar scan configuration capabilities. Nessus offers pre-configured templates with extensive plugin coverage.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Select scan template',
                  description: 'Use the Nessus template selection menu to choose an appropriate scan template (e.g., "Full and fast", "Credentialed scan").',
                  purpose: 'Learn to select a scan template.',
                },
                {
                  step: 2,
                  title: 'Initiate the scan',
                  description: 'Use the scan interface to initiate the vulnerability scan with the selected template.',
                  purpose: 'Learn to initiate a vulnerability scan.',
                },
              ],
              expectedObservations: [
                'The scan template is selected and applied to the scan configuration.',
                'The scan is initiated and progress can be monitored in the interface.',
              ],
            },
            independentPractice: {
              task: 'Configure a vulnerability scan using an appropriate Nessus template (e.g., "Full and fast") for a test network range, and initiate the scan to monitor its progress.',
              hints: [
                'Use the predefined templates as a starting point, then customize as needed.',
                'Define the target IP range or specific host IPs in the scan configuration.',
              ],
            },
            verification: {
              criteria: [
                'You can select a scan template for a vulnerability scan.',
                'You can initiate a vulnerability scan with the selected template.',
              ],
              howToCheck: 'Select a scan template and initiate the scan, verifying the scan starts and progress is visible.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to define the target scope; the scan may default to localhost or an empty range.',
                whyItOccurs: 'Without defined targets, the scan may not include the desired assets, leading to incomplete coverage.',
                howToAvoid: 'Always explicitly define the target network range or specific hosts before initiating a scan.',
              },
              {
                mistake: 'Selecting a template that is too deep for the environment; may cause performance issues or service disruptions.',
                whyItOccurs: 'Templates that include many checks may impact target system performance or availability.',
                howToAvoid: 'Start with lighter templates and increase depth gradually based on the environment\'s tolerance.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you define target hosts in Nessus?',
                'What scan templates are available and how do you choose?',
                'How do you balance scan depth with system performance?',
              ],
              answers: [
                'Target hosts are defined in the scan configuration, specifying IP ranges or individual host IPs.',
                'Nessus provides predefined templates (e.g., "Full and fast", "Credentialed scan") that determine the depth and type of checks.',
                'Start with lighter templates and increase depth gradually based on the environment\'s tolerance for scan-related load.',
              ],
            },
            notesPrompt: 'Document the target host configuration, the scan template selected, and the scan progress observations. Note any performance considerations and the approach taken for target definition.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-05-02-03',
            title: 'Interpreting Scan Results',
            moduleId: 'module-05-02-01',
            toolId: 'tool-05-02',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Interpret vulnerability scan results in Nessus.',
              'Understand severity ratings and vulnerability classifications.',
              'Prioritize vulnerabilities based on risk and business impact.',
            ],
            theory: 'Nessus scan results provide detailed information about identified vulnerabilities, including severity ratings (CVSS-based), plugin IDs, affected systems, and remediation guidance. Understanding how to interpret these results is essential for prioritizing remediation efforts and communicating findings to stakeholders.',
            toolOverview: {
              whatItIs: 'Interpreting vulnerability scan results in Nessus.',
              whyItExists: 'Provides detailed vulnerability information that enables prioritization and remediation. Essential for translating raw scan data into actionable security insights.',
              problemsItSolves: ['Identifying identified vulnerabilities', 'Understanding severity and risk', 'Prioritizing remediation efforts'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['Severity ratings (CVSS-based)', 'Plugin ID identification', 'Affected system listing', 'Remediation guidance'],
              strengths: ['Detailed vulnerability information', 'CVSS-based severity ratings', 'Remediation guidance for each vulnerability'],
              limitations: ['Severity ratings may not reflect business impact', 'Remediation guidance may vary in effectiveness across environments', 'Large scans may produce overwhelming volumes of results'],
              professionalUse: 'Vulnerability prioritization, remediation planning, stakeholder communication, risk assessment.',
              comparisonWithSimilar: 'Greenbone / OpenVAS, Qualys, and Rapid7 provide similar scan result interpretation. Nessus offers detailed severity ratings and remediation guidance.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'View scan results',
                  description: 'Navigate to the scan results section and view the identified vulnerabilities with their severity ratings and plugin IDs.',
                  purpose: 'Learn to view scan results.',
                },
                {
                  step: 2,
                  title: 'Filter by severity',
                  description: 'Use the filter options to focus on high and critical severity vulnerabilities.',
                  purpose: 'Learn to filter results by severity.',
                },
              ],
              expectedObservations: [
                'The scan results display identified vulnerabilities with severity ratings and plugin IDs.',
                'The filter options allow focusing on high and critical severity vulnerabilities.',
              ],
            },
            independentPractice: {
              task: 'Run a vulnerability scan, then filter the results to view only high and critical severity vulnerabilities, and review the remediation guidance for each.',
              hints: [
                'Use the filter options in the results interface to select severity levels.',
                'Review the remediation guidance provided for each identified vulnerability.',
              ],
            },
            verification: {
              criteria: [
                'You can view scan results with severity ratings and plugin IDs.',
                'You can filter results by severity and review remediation guidance.',
              ],
              howToCheck: 'Run a scan, filter by high/critical severity, and verify the remediation guidance is displayed.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to prioritize vulnerabilities; including all severity levels can overwhelm stakeholders.',
                whyItOccurs: 'Including all vulnerabilities may mask the most critical issues and make remediation planning difficult.',
                howToAvoid: 'Focus on high and critical severity vulnerabilities for executive reports, or provide a comprehensive view for technical teams with prioritization.',
              },
              {
                mistake: 'Overlooking the remediation guidance; the scan identifies vulnerabilities but may not provide complete fix instructions.',
                whyItOccurs: 'Remediation guidance varies in completeness; some may require additional research or vendor coordination.',
                howToAvoid: 'Always review the remediation guidance and supplement with vendor documentation or internal expertise as needed.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you interpret vulnerability scan results in Nessus?',
                'What are CVSS-based severity ratings and how are they used?',
                'Why is prioritization important in vulnerability management?',
              ],
              answers: [
                'Nessus scan results include severity ratings based on CVSS, which help prioritize remediation efforts.',
                'CVSS (Common Vulnerability Scoring System) provides a standardized severity score from 0.0 to 10.0.',
                'Prioritization ensures that the most critical vulnerabilities are addressed first, reducing risk efficiently.',
              ],
            },
            notesPrompt: 'Document the scan results, the severity ratings and plugin IDs observed, the filtered results, and the remediation guidance reviewed. Note any prioritization decisions and the rationale for stakeholder communication.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-05-02-04',
            title: 'Vulnerability Remediation',
            moduleId: 'module-05-02-01',
            toolId: 'tool-05-02',
            level: 'Level 2 — Intermediate',
            durationMinutes: 75,
            objectives: [
              'Plan vulnerability remediation based on Nessus scan results.',
              'Understand remediation strategies for different vulnerability types.',
              'Coordinate remediation efforts with development and operations teams.',
            ],
            theory: 'Vulnerability remediation involves planning and executing fixes for identified vulnerabilities. Strategies vary by vulnerability type (e.g., patching, configuration changes, compensating controls). Coordinating remediation with development and operations teams ensures that fixes are applied correctly and do not disrupt business operations. Understanding remediation strategies is essential for reducing organizational risk.',
            toolOverview: {
              whatItIs: 'Vulnerability remediation planning and coordination in Nessus.',
              whyItExists: 'Provides a structured approach to fixing identified vulnerabilities and reducing organizational risk. Essential for translating scan findings into actual security improvements.',
              problemsItSolves: ['Planning fixes for identified vulnerabilities', 'Coordinating with development and operations teams', 'Reducing organizational risk through systematic remediation'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['Remediation guidance per vulnerability', 'Status tracking (open/in progress/closed)', 'Coordinate with development and operations'],
              strengths: ['Structured remediation approach', 'Status tracking for tracking progress', 'Coordination workflows for team collaboration'],
              limitations: ['Remediation may require coordination across multiple teams', 'Patching may require testing and validation to avoid service disruptions', 'Some vulnerabilities may require compensating controls rather than direct fixes'],
              professionalUse: 'Vulnerability remediation, cross-team coordination, risk reduction, security improvement.',
              comparisonWithSimilar: 'Greenbone / OpenVAS, Qualys, and Rapid7 provide similar remediation tracking. Nessus offers structured remediation guidance and status tracking.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Select a vulnerability for remediation',
                  description: 'From the scan results, select a high-severity vulnerability and review the remediation guidance.',
                  purpose: 'Learn to select a vulnerability for remediation.',
                },
                {
                  step: 2,
                  title: 'Track remediation status',
                  description: 'Update the vulnerability status to "in progress" and coordinate with the responsible team for remediation.',
                  purpose: 'Learn to track remediation status.',
                },
              ],
              expectedObservations: [
                'The selected vulnerability is identified with remediation guidance.',
                'The status is updated to "in progress" and coordination is initiated.',
              ],
            },
            independentPractice: {
              task: 'From a scan results list, select a high-severity vulnerability, review the remediation guidance, and update the status to "in progress," noting the team responsible for remediation.',
              hints: [
                'Use the status tracking feature to change the vulnerability status.',
                'Add a comment or ticket reference to coordinate with the responsible team.',
              ],
            },
            verification: {
              criteria: [
                'You can select a vulnerability for remediation from scan results.',
                'You can update the remediation status and coordinate with the responsible team.',
              ],
              howToCheck: 'Select a vulnerability, update the status to "in progress," and verify the status change and coordination notes are saved.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to coordinate remediation with relevant teams; fixes may be applied incorrectly or cause service disruptions.',
                whyItOccurs: 'Vulnerability remediation often requires changes to production systems; lack of coordination can lead to unintended consequences.',
                howToAvoid: 'Always coordinate remediation with the responsible development, operations, or system administration teams before applying fixes.',
              },
              {
                mistake: 'Failing to test remediation changes in a staging environment first; patches may break functionality.',
                whyItOccurs: 'Applying patches or configuration changes directly to production without testing may cause service outages or functional issues.',
                howToAvoid: 'Always test remediation changes in a staging or development environment first, and validate that the vulnerability is resolved without introducing new issues.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you plan vulnerability remediation based on Nessus scan results?',
                'What are common remediation strategies for different vulnerability types?',
                'Why is coordination with development and operations teams important?',
              ],
              answers: [
                'Remediation planning involves selecting vulnerabilities, reviewing guidance, and coordinating with the responsible teams.',
                'Strategies include patching, configuration changes, and implementing compensating controls.',
                'Coordination ensures that fixes are applied correctly and do not disrupt business operations.',
              ],
            },
            notesPrompt: 'Document the selected vulnerability, the remediation guidance reviewed, the team responsible, and the status update. Note any coordination challenges and lessons learned about remediation planning.',
            sessionDuration: '75',
            difficulty: 'Intermediate',
          },
          {
            id: 'lesson-05-02-05',
            title: 'Advanced Scanning Techniques',
            moduleId: 'module-05-02-01',
            toolId: 'tool-05-02',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Perform advanced vulnerability scanning techniques in Nessus.',
              'Configure credentialed scanning, authenticated scanning, and custom policies.',
              'Execute specialized scans for web applications and compliance.',
            ],
            theory: 'Advanced scanning techniques in Nessus include credentialed scanning (authenticated vulnerability assessment), authenticated scanning (testing with valid credentials), and custom policies tailored to specific environments. Additionally, specialized scans for web applications and compliance provide targeted assessment capabilities. Mastering these techniques enables more accurate and comprehensive vulnerability assessment.',
            toolOverview: {
              whatItIs: 'Advanced scanning techniques in Nessus.',
              whyItExists: 'Allows security analysts to tailor scanning approaches for specific environments and assessment goals. Essential for comprehensive vulnerability assessment beyond basic unauthenticated scanning.',
              problemsItSolves: ['Credentialed vulnerability assessment', 'Authenticated scanning for internal threats', 'Custom policies for environment-specific needs', 'Web application and compliance-focused scanning'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['Credentialed scanning setup', 'Custom policy creation', 'Web application scanning', 'Compliance scanning'],
              strengths: ['Tailored scanning for specific environments', 'Accurate credentialed assessment', 'Specialized web application and compliance scanning'],
              limitations: ['Credential setup may require additional configuration', 'Custom policies require understanding of the environment', 'Web application scanning may produce false positives'],
              professionalUse: 'Comprehensive vulnerability assessment, internal threat detection, compliance validation, targeted assessment.',
              comparisonWithSimilar: 'Greenbone / OpenVAS, Qualys, and Rapid7 provide similar advanced scanning capabilities. Nessus is noted for its credentialed scanning and custom policy support.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Configure credentialed scanning',
                  description: 'Set up credentialed scanning by defining valid credentials (username/password) that the scanner will use to authenticate to target systems.',
                  purpose: 'Learn to configure credentialed scanning.',
                },
                {
                  step: 2,
                  title: 'Run a web application scan',
                  description: 'Use the specialized web application scan configuration to scan a sample web application for common vulnerabilities such as SQL injection and XSS.',
                  purpose: 'Learn to run a web application scan.',
                },
              ],
              expectedObservations: [
                'The credentialed scanning configuration is set up with valid credentials.',
                'The web application scan is initiated and identifies web application vulnerabilities.',
              ],
            },
            independentPractice: {
              task: 'Configure credentialed scanning with test credentials and run a web application scan on a sample target, identifying common web application vulnerabilities.',
              hints: [
                'Use the scanning configuration menu to define credentials and select the web application scan profile.',
                'Use a test target that is safe to scan and does not contain production data.',
              ],
            },
            verification: {
              criteria: [
                'You can configure credentialed scanning with valid credentials.',
                'You can run a web application scan and identify vulnerabilities.',
              ],
              howToCheck: 'Configure credentials, select the web application scan profile, and initiate the scan to verify the identified vulnerabilities.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to properly configure credentials; credentialed scans may fall back to unauthenticated scanning.',
                whyItOccurs: 'If credentials are misconfigured or fail to authenticate, the scan may operate in unauthenticated mode, missing vulnerabilities that require authentication to detect.',
                howToAvoid: 'Test credential connectivity before running a full credentialed scan, and verify that the scanner successfully authenticates to at least one target.',
              },
              {
                mistake: 'Running web application scans against production environments without proper authorization and safety measures.',
                whyItOccurs: 'Web application scans can impact application performance or trigger security controls, potentially disrupting production services.',
                howToAvoid: 'Always test web application scans in staging or development environments first, and ensure proper authorization is obtained for production scans.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you configure credentialed scanning in Nessus?',
                'What are the differences between credentialed and unauthenticated scanning?',
                'Why should web application scans be tested in staging environments?',
              ],
              answers: [
                'Credentialed scanning is configured by defining valid username/password credentials in the scan configuration, which the scanner uses to authenticate to target systems.',
                'Credentialed scanning authenticates to target systems and can detect vulnerabilities that require authentication; unauthenticated scanning detects network-level vulnerabilities without authentication.',
                'Web application scans can impact performance or trigger security controls; staging environments are safer for initial testing.',
              ],
            },
            notesPrompt: 'Document the credentialed scanning configuration, the credentials used (note: avoid storing real credentials in documentation), the web application scan configuration, and the vulnerabilities identified. Note any authorization considerations and the environment (staging vs. production).',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
          {
            id: 'lesson-05-02-06',
            title: 'Reporting and Compliance',
            moduleId: 'module-05-02-01',
            toolId: 'tool-05-02',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Generate vulnerability reports from Nessus scan results.',
              'Configure reports for compliance requirements (e.g., PCI-DSS, HIPAA).',
              'Export reports in various formats for stakeholders and auditors.',
            ],
            theory: 'Nessus provides report generation capabilities that enable analysts to create detailed vulnerability reports based on scan results. Reports can be configured to meet compliance requirements (e.g., PCI-DSS, HIPAA) and can be exported in various formats (HTML, PDF, CSV) for stakeholders and auditors. Understanding report configuration is essential for maintaining compliance and communicating security posture to leadership.',
            toolOverview: {
              whatItIs: 'Reporting and compliance configuration in Nessus.',
              whyItExists: 'Provides the ability to generate and export security reports for compliance and stakeholder communication. Essential for maintaining regulatory compliance and demonstrating security posture.',
              problemsItSolves: ['Generating compliance reports', 'Communicating security posture to leadership', 'Maintaining audit trails'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['Report templates', 'Compliance frameworks (PCI-DSS, HIPAA)', 'Export formats (HTML, PDF, CSV)', 'Scheduled reporting'],
              strengths: ['Pre-built compliance report templates', 'Flexible export formats', 'Scheduled reporting for ongoing monitoring'],
              limitations: ['Report customization may require template editing', 'Export formats may lose some interactive scan features', 'Compliance coverage may not include all specific regulatory requirements'],
              professionalUse: 'Compliance reporting, stakeholder communication, audit preparation, security posture demonstration.',
              comparisonWithSimilar: 'Greenbone / OpenVAS, Qualys, and Rapid7 provide similar reporting capabilities. Nessus offers pre-built compliance templates and flexible export options.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Generate a compliance report',
                  description: 'Use the report generation interface to select a compliance template (e.g., PCI-DSS) and generate a report based on scan results.',
                  purpose: 'Learn to generate a compliance report.',
                },
                {
                  step: 2,
                  title: 'Export the report in a desired format',
                  description: 'Select the desired export format (HTML, PDF, or CSV) and save the report for distribution to stakeholders.',
                  purpose: 'Learn to export reports.',
                },
              ],
              expectedObservations: [
                'The compliance report is generated with the selected template coverage.',
                'The report can be exported in the chosen format and saved for distribution.',
              ],
            },
            independentPractice: {
              task: 'Generate a vulnerability report using a compliance template (e.g., PCI-DSS) and export it in HTML format for review by stakeholders.',
              hints: [
                'Use the report generation menu to select a compliance framework template.',
                'Choose the export format that best suits your audience (HTML for web viewing, PDF for printing, CSV for further analysis).',
              ],
            },
            verification: {
              criteria: [
                'You can generate a compliance report using a template.',
                'You can export the report in a desired format.',
              ],
              howToCheck: 'Generate a report using a template and verify the export format is correct.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to select the appropriate compliance template; reports may not cover required regulatory areas.',
                whyItOccurs: 'Different templates cover different frameworks; selecting the wrong one may result in missing critical compliance areas.',
                howToAvoid: 'Review the available templates and select one that matches your organization\'s compliance requirements.',
              },
              {
                mistake: 'Failing to review the exported report for accuracy before distribution.',
                whyItOccurs: 'Report generation may include errors or incomplete data if not validated.',
                howToAvoid: 'Always review the generated report for accuracy and completeness before sharing with stakeholders or auditors.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you generate a compliance report in Nessus?',
                'What export formats are available for reports?',
                'Why is it important to review reports before distribution?',
              ],
              answers: [
                'Reports are generated using pre-built templates for frameworks like PCI-DSS, HIPAA, and others.',
                'Reports can be exported in HTML, PDF, and CSV formats.',
                'Reviewing ensures that the report accurately reflects the organization\'s security posture and compliance status.',
              ],
            },
            notesPrompt: 'Document the report template selected, the compliance framework covered, the export format chosen, and any observations about the report content. Note any adjustments made for specific stakeholder needs.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
          {
            id: 'lesson-05-02-07',
            title: 'Integration with Other Tools',
            moduleId: 'module-05-02-01',
            toolId: 'tool-05-02',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Integrate Nessus with other vulnerability management and SIEM tools.',
              'Exchange vulnerability data via XML, JSON, or CSV.',
              'Coordinate vulnerability data across platforms for comprehensive risk assessment.',
            ],
            theory: 'Nessus can be integrated with other vulnerability management and SIEM tools via XML, JSON, or CSV exports. Integration enables vulnerability data to be exchanged across platforms, providing a unified view of organizational risk and enabling coordinated remediation efforts. Understanding integration capabilities is essential for incorporating vulnerability assessment into broader security operations.',
            toolOverview: {
              whatItIs: 'Integration with other tools in Nessus.',
              whyItExists: 'Provides the ability to exchange vulnerability data across platforms, enabling a unified view of organizational risk and coordinated remediation. Essential for incorporating vulnerability assessment into broader security operations.',
              problemsItSolves: ['Unified view of organizational risk', 'Coordinated remediation across platforms', 'Integration with SIEM and ticketing systems'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['XML/JSON/CSV data export', 'API-based integration', 'SIEM connector', 'Plugin integration'],
              strengths: ['Flexible data export formats', 'Integration with widely-used platforms', 'Coordinated remediation workflows'],
              limitations: ['Integration setup may require configuration and mapping', 'Data model differences may require field mapping', 'Some platforms may have limited support for Nessus output formats'],
              professionalUse: 'Unified vulnerability management, SIEM integration, coordinated remediation, risk assessment across tools.',
              comparisonWithSimilar: 'Greenbone / OpenVAS, Qualys, and Rapid7 provide similar integration capabilities. Nessus offers flexible export formats and widespread platform integration.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Export vulnerability data as XML or JSON',
                  description: 'Use the Nessus export functionality to generate an XML or JSON file containing identified vulnerabilities.',
                  purpose: 'Learn to export vulnerability data as XML or JSON.',
                },
                {
                  step: 2,
                  title: 'Import data into a SIEM',
                  description: 'Import the generated XML or JSON data into a SIEM platform for correlated analysis and reporting.',
                  purpose: 'Learn to import data into a SIEM.',
                },
              ],
              expectedObservations: [
                'The XML or JSON file is generated containing identified vulnerabilities.',
                'The data is imported into the SIEM platform and visible in the correlated analysis interface.',
              ],
            },
            independentPractice: {
              task: 'Export vulnerability data as XML or JSON from Nessus, then import the data into a SIEM platform and verify that the vulnerabilities are visible in the correlated analysis interface.',
              hints: [
                'Use the export functionality in the scan results interface to generate XML or JSON.',
                'Use the SIEM\'s import functionality to ingest the data, mapping fields as needed.',
              ],
            },
            verification: {
              criteria: [
                'You can export vulnerability data as XML or JSON from Nessus.',
                'You can import the data into a SIEM and verify the vulnerabilities are visible.',
              ],
              howToCheck: 'Export as XML or JSON, import into the SIEM, and verify the vulnerabilities are visible in the correlated analysis.',
            },
            commonMistakes: [
              {
                mistake: 'Failing to map data fields between Nessus and the target platform; may result in incomplete or inaccurate import.',
                whyItOccurs: 'Different platforms may use different field names and structures for vulnerability data, requiring mapping during import.',
                howToAvoid: 'Review the field structures of both platforms and define mappings before importing, or use standardized formats to minimize mapping effort.',
              },
              {
                mistake: 'Overlooking the need for valid plugin ID mappings; some SIEMs may expect specific plugin ID formats.',
                whyItOccurs: 'SIEM platforms may expect specific Nessus plugin ID formats; using incompatible formats may result in import errors or incomplete data.',
                howToAvoid: 'Review the target SIEM\'s import requirements and ensure the Nessus output matches the expected format.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you integrate Nessus with other tools?',
                'What export formats support vulnerability data exchange (e.g., XML, JSON, CSV)?',
                'What should be considered when integrating with a SIEM?',
              ],
              answers: [
                'Nessus supports XML, JSON, and CSV exports for vulnerability data exchange.',
                'Integration may require field mapping to align data structures between platforms.',
                'Review the target SIEM\'s import requirements and ensure the Nessus output matches the expected format.',
              ],
            },
            notesPrompt: 'Document the integration approach, the data export format selected, and the import results. Note any field mapping challenges and the effectiveness of the correlated analysis.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
          {
            id: 'lesson-05-02-08',
            title: 'Automation and Orchestration',
            moduleId: 'module-05-02-01',
            toolId: 'tool-05-02',
            level: 'Level 3 — Advanced',
            durationMinutes: 75,
            objectives: [
              'Automate vulnerability scanning workflows in Nessus.',
              'Integrate scanning into CI/CD pipelines for continuous assessment.',
              'Orchestrate remediation workflows with SOAR platforms.',
            ],
            theory: 'Automation and orchestration in Nessus enable security teams to integrate vulnerability scanning into CI/CD pipelines for continuous assessment, and orchestrate remediation workflows with SOAR platforms for automated response. Automating repetitive tasks reduces analyst workload and ensures consistent, frequent vulnerability assessment as part of the development lifecycle. Understanding how to integrate scanning into automated workflows is essential for modern DevSecOps practices.',
            toolOverview: {
              whatItIs: 'Automation and orchestration in Nessus.',
              whyItExists: 'Enables continuous vulnerability assessment as part of the development lifecycle and orchestrated remediation with SOAR platforms. Essential for scaling SOC operations and incorporating security into DevOps practices.',
              problemsItSolves: ['Reduced analyst workload', 'Faster response to recurring vulnerabilities', 'Consistent assessment as part of CI/CD'],
              domainBelongsTo: 'Vulnerability Management',
              majorFeatures: ['CI/CD pipeline integration', 'SOAR orchestration', 'Scheduled and recurring scans', 'API-driven automation'],
              strengths: ['Reduced analyst workload', 'Faster response to recurring vulnerabilities', 'Consistent assessment as part of CI/CD'],
              limitations: ['Initial setup and configuration effort', 'Complexity of pipeline and SOAR integration', 'Dependence on integration APIs and workflows'],
              professionalUse: 'DevSecOps, continuous vulnerability assessment, automated remediation, SOC scaling.',
              comparisonWithSimilar: 'Greenbone / OpenVAS, Qualys, and Rapid7 provide similar pipeline integrations and SOAR orchestration. Nessus offers API-driven automation and widespread pipeline compatibility.',
            },
            practicalDemonstration: {
              type: 'synthetic',
              steps: [
                {
                  step: 1,
                  title: 'Integrate with a CI/CD pipeline',
                  description: 'Configure Nessus scanning as a step in a CI/CD pipeline (e.g., using a script or plugin) to perform automated vulnerability assessment on every build.',
                  purpose: 'Learn to integrate with a CI/CD pipeline.',
                },
                {
                  step: 2,
                  title: 'Orchestrate remediation with SOAR',
                  description: 'Configure a SOAR platform to trigger a Nessus scan and automatically create remediation tasks when high-severity vulnerabilities are detected.',
                  purpose: 'Learn to orchestrate remediation with SOAR.',
                },
              ],
              expectedObservations: [
                'The CI/CD pipeline integration is configured and performs automated scanning on every build.',
                'The SOAR platform triggers the scan and creates remediation tasks when high-severity vulnerabilities are detected.',
              ],
            },
            independentPractice: {
              task: 'Describe how you would integrate Nessus into a CI/CD pipeline for continuous vulnerability assessment, and describe how a SOAR platform could orchestrate remediation workflows based on scan results.',
              hints: [
                'Use API calls or scripts to integrate the scanner into pipeline stages (e.g., post-build, post-deploy).',
                'Use the SOAR platform\'s API to trigger the scanner and configure automated task creation based on severity thresholds.',
              ],
            },
            verification: {
              criteria: [
                'You can describe CI/CD pipeline integration for continuous assessment.',
                'You can describe SOAR orchestration for remediation workflows.',
              ],
              howToCheck: 'Describe the integration approach and the SOAR orchestration steps, verifying the correct approach.',
            },
            commonMistakes: [
              {
                mistake: 'Automating without proper validation; automated scans may have unintended consequences or fail to detect vulnerabilities in the pipeline context.',
                whyItOccurs: 'Pipeline contexts may differ from manual scanning environments, and automated scans may miss context-specific vulnerabilities.',
                howToAvoid: 'Always validate automated scans in a test pipeline before deploying to production, and tune the scan configuration for the pipeline context.',
              },
              {
                mistake: 'Over-automating too quickly; complex assessments may require human decision-making and cannot be fully automated.',
                whyItOccurs: 'Not all vulnerability assessment scenarios are suitable for automation, especially those requiring contextual analysis or business risk evaluation.',
                howToAvoid: 'Start with simple, high-frequency automations (e.g., basic credentialed scans) and gradually expand to more complex automations.',
              },
            ],
            knowledgeReview: {
              questions: [
                'How do you automate vulnerability scanning workflows in Nessus?',
                'How can SOAR platforms orchestrate remediation based on scan results?',
                'What should be considered before automating in a CI/CD pipeline?',
              ],
              answers: [
                'Automation is achieved via API-driven scanning integrated into CI/CD pipeline stages.',
                'SOAR platforms can trigger scans and automatically create remediation tasks based on severity thresholds.',
                'Validate automation in test pipelines; avoid automating complex assessments; start with high-frequency, low-risk automations.',
              ],
            },
            notesPrompt: 'Document the CI/CD pipeline integration approach, the SOAR orchestration steps, and the evaluation findings. Note any challenges encountered and lessons learned about automation and orchestration in the organization.',
            sessionDuration: '75',
            difficulty: 'Advanced',
          },
        ],
      },
    ],
    order: 2,
  },
  {
    id: 'tool-05-03',
    name: 'NVD',
    description: 'National Vulnerability Database. Authoritative source for CVE vulnerability information and severity data.',
    domainId: 'domain-05',
    category: 'Reference',
    difficulty: 'Intermediate',
    estimatedSessions: 4,
    modules: [],
    order: 3,
  },
  {
    id: 'tool-05-04',
    name: 'CVE databases',
    description: 'Common Vulnerabilities and Exposures databases. Research and track disclosed vulnerabilities.',
    domainId: 'domain-05',
    category: 'Reference',
    difficulty: 'Beginner',
    estimatedSessions: 3,
    modules: [],
    order: 4,
  },
  {
    id: 'tool-05-05',
    name: 'CVSS Calculator',
    description: 'Common Vulnerability Scoring System. Quantify vulnerability severity on a standardized scale.',
    domainId: 'domain-05',
    category: 'Scoring',
    difficulty: 'Intermediate',
    estimatedSessions: 3,
    modules: [],
    order: 5,
  },
  {
    id: 'tool-05-06',
    name: 'DefectDojo',
    description: 'Vulnerability and risk management platform. Consolidate findings, track remediation, and manage risk.',
    domainId: 'domain-05',
    category: 'Management',
    difficulty: 'Advanced',
    estimatedSessions: 8,
    modules: [],
    order: 6,
  },
]

// Domain 06 Tools
domain06.tools = [
  {
    id: 'tool-06-01',
    name: 'Autopsy',
    description: 'Open source digital forensics platform. Graphical interface for The Sleuth Kit, making forensic analysis accessible.',
    domainId: 'domain-06',
    category: 'Forensic Platform',
    difficulty: 'Intermediate',
    estimatedSessions: 8,
    modules: [],
    order: 1,
  },
  {
    id: 'tool-06-02',
    name: 'FTK Imager',
    description: 'Forensic evidence acquisition and imaging. Create disk images, write blockers, and evidence preservation.',
    domainId: 'domain-06',
    category: 'Evidence Acquisition',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 2,
  },
  {
    id: 'tool-06-03',
    name: 'Velociraptor',
    description: 'Fast endpoint telemetry and forensic collection. Query endpoints at scale for indicators of compromise.',
    domainId: 'domain-06',
    category: 'Endpoint Forensics',
    difficulty: 'Advanced',
    estimatedSessions: 6,
    modules: [],
    order: 3,
  },
  {
    id: 'tool-06-04',
    name: 'Volatility',
    description: 'Memory forensics framework. Analyze RAM dumps to extract artifacts, processes, and malware evidence.',
    domainId: 'domain-06',
    category: 'Memory Forensics',
    difficulty: 'Advanced',
    estimatedSessions: 10,
    modules: [],
    order: 4,
  },
  {
    id: 'tool-06-05',
    name: 'Plaso / log2timeline',
    description: 'Timeline creation and log analysis. Build chronological event timelines from forensic artifacts.',
    domainId: 'domain-06',
    category: 'Timeline Analysis',
    difficulty: 'Advanced',
    estimatedSessions: 6,
    modules: [],
    order: 5,
  },
  {
    id: 'tool-06-06',
    name: 'KAPE',
    description: 'Known Archives Production Extractor. Extract artifacts from forensic images for specific file types and evidence.',
    domainId: 'domain-06',
    category: 'Artifact Extraction',
    difficulty: 'Intermediate',
    estimatedSessions: 4,
    modules: [],
    order: 6,
  },
]

// Domain 07 Tools
domain07.tools = [
  {
    id: 'tool-07-01',
    name: 'MISP',
    description: 'Malware Information Sharing Platform. Share threat intelligence indicators among trusted parties.',
    domainId: 'domain-07',
    category: 'Platform',
    difficulty: 'Advanced',
    estimatedSessions: 8,
    modules: [],
    order: 1,
  },
  {
    id: 'tool-07-02',
    name: 'VirusTotal',
    description: 'File and URL reputation analysis. Check hashes, domains, and URLs against multiple antivirus engines.',
    domainId: 'domain-07',
    category: 'Analysis',
    difficulty: 'Beginner',
    estimatedSessions: 4,
    modules: [],
    order: 2,
  },
  {
    id: 'tool-07-03',
    name: 'AbuseIPDB',
    description: 'IP reputation database. Community-contributed IP address abuse reports.',
    domainId: 'domain-07',
    category: 'Analysis',
    difficulty: 'Beginner',
    estimatedSessions: 3,
    modules: [],
    order: 3,
  },
  {
    id: 'tool-07-04',
    name: 'AlienVault OTX',
    description: 'Open Threat Exchange. Share and consume threat intelligence indicators and campaigns.',
    domainId: 'domain-07',
    category: 'Platform',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 4,
  },
  {
    id: 'tool-07-05',
    name: 'MITRE ATT&CK',
    description: '(Duplicate domain-level reference). Tactics and techniques knowledge base.',
    domainId: 'domain-07',
    category: 'Framework',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 5,
  },
  {
    id: 'tool-07-06',
    name: 'CVE/NVD',
    description: 'Common Vulnerabilities and Exposures / National Vulnerability Database.',
    domainId: 'domain-07',
    category: 'Reference',
    difficulty: 'Intermediate',
    estimatedSessions: 4,
    modules: [],
    order: 6,
  },
]

// Domain 08 Tools
domain08.tools = [
  {
    id: 'tool-08-01',
    name: 'Microsoft Defender',
    description: 'Windows endpoint security. Built-in antivirus and endpoint detection and response.',
    domainId: 'domain-08',
    category: 'Endpoint',
    difficulty: 'Beginner',
    estimatedSessions: 5,
    modules: [],
    order: 1,
  },
  {
    id: 'tool-08-02',
    name: 'Sysmon',
    description: 'Windows system monitor (also in SOC domain). Detailed Windows event logging for security visibility.',
    domainId: 'domain-08',
    category: 'Endpoint',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 2,
  },
  {
    id: 'tool-08-03',
    name: 'osquery',
    description: 'SQL-based endpoint visibility (also in SOC domain). Query operating system as a database.',
    domainId: 'domain-08',
    category: 'Endpoint',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 3,
  },
  {
    id: 'tool-08-04',
    name: 'Wazuh Agent',
    description: 'Endpoint security agent. Integrates with Wazuh SIEM for monitoring and response.',
    domainId: 'domain-08',
    category: 'Endpoint',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 4,
  },
  {
    id: 'tool-08-05',
    name: 'Windows Event Viewer',
    description: '(Also in SOC domain). Windows event log inspection.',
    domainId: 'domain-08',
    category: 'Endpoint',
    difficulty: 'Beginner',
    estimatedSessions: 3,
    modules: [],
    order: 5,
  },
  {
    id: 'tool-08-06',
    name: 'Linux auditd',
    description: 'Linux audit daemon. Audit system calls and events for security monitoring and investigation.',
    domainId: 'domain-08',
    category: 'Endpoint',
    difficulty: 'Advanced',
    estimatedSessions: 6,
    modules: [],
    order: 6,
  },
]

// Domain 09 Tools
domain09.tools = [
  {
    id: 'tool-09-01',
    name: 'Active Directory',
    description: 'Windows directory service. User authentication, authorization, and group policy management.',
    domainId: 'domain-09',
    category: 'Directory Service',
    difficulty: 'Intermediate',
    estimatedSessions: 8,
    modules: [],
    order: 1,
  },
  {
    id: 'tool-09-02',
    name: 'LDAP',
    description: 'Lightweight Directory Access Protocol. Directory service protocol for accessing distributed directory services.',
    domainId: 'domain-09',
    category: 'Directory Service',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 2,
  },
  {
    id: 'tool-09-03',
    name: 'Keycloak',
    description: 'Open source identity and access management. Authentication and authorization for applications.',
    domainId: 'domain-09',
    category: 'IAM Platform',
    difficulty: 'Intermediate',
    estimatedSessions: 6,
    modules: [],
    order: 3,
  },
  {
    id: 'tool-09-04',
    name: 'Microsoft Entra ID',
    description: 'Cloud identity and access management (formerly Azure AD). Single sign-on, MFA, and conditional access.',
    domainId: 'domain-09',
    category: 'Cloud IAM',
    difficulty: 'Intermediate',
    estimatedSessions: 6,
    modules: [],
    order: 4,
  },
  {
    id: 'tool-09-05',
    name: 'OAuth 2.0',
    description: 'Authorization framework. Delegate access to resources without sharing credentials.',
    domainId: 'domain-09',
    category: 'Authorization',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 5,
  },
  {
    id: 'tool-09-06',
    name: 'OpenID Connect',
    description: 'Authentication layer on top of OAuth 2.0. Verify user identity and obtain basic profile information.',
    domainId: 'domain-09',
    category: 'Authentication',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 6,
  },
  {
    id: 'tool-09-07',
    name: 'MFA',
    description: 'Multi-Factor Authentication. Additional verification beyond passwords for identity confirmation.',
    domainId: 'domain-09',
    category: 'Authentication',
    difficulty: 'Beginner',
    estimatedSessions: 4,
    modules: [],
    order: 7,
  },
]

// Domain 10 Tools
domain10.tools = [
  {
    id: 'tool-10-01',
    name: 'OpenSSL',
    description: 'SSL/TLS toolkit. Cryptographic commands for generating keys, certificates, and encrypting data.',
    domainId: 'domain-10',
    category: 'Cryptography',
    difficulty: 'Intermediate',
    estimatedSessions: 8,
    modules: [],
    order: 1,
  },
  {
    id: 'tool-10-02',
    name: 'GnuPG / GPG',
    description: 'Pretty Good Privacy. Encryption and signing for email and data security.',
    domainId: 'domain-10',
    category: 'Encryption',
    difficulty: 'Intermediate',
    estimatedSessions: 6,
    modules: [],
    order: 2,
  },
  {
    id: 'tool-10-03',
    name: 'Hashing utilities',
    description: 'Command-line and utility tools for generating hash values (SHA-256, MD5, etc.).',
    domainId: 'domain-10',
    category: 'Hashing',
    difficulty: 'Beginner',
    estimatedSessions: 3,
    modules: [],
    order: 3,
  },
  {
    id: 'tool-10-04',
    name: 'KeePassXC',
    description: 'Password manager. Secure password storage with database encryption and auto-fill.',
    domainId: 'domain-10',
    category: 'Password Management',
    difficulty: 'Beginner',
    estimatedSessions: 4,
    modules: [],
    order: 4,
  },
  {
    id: 'tool-10-05',
    name: 'BitLocker',
    description: 'Full-volume encryption for Windows. Protect data at rest on Windows systems.',
    domainId: 'domain-10',
    category: 'Encryption',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 5,
  },
  {
    id: 'tool-10-06',
    name: 'VeraCrypt',
    description: 'Open source disk encryption. Create encrypted volumes and containers cross-platform.',
    domainId: 'domain-10',
    category: 'Encryption',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 6,
  },
]

// Domain 11 Tools
domain11.tools = [
  {
    id: 'tool-11-01',
    name: 'Trivy',
    description: 'Container vulnerability scanner. Scan container images for known vulnerabilities.',
    domainId: 'domain-11',
    category: 'Scanning',
    difficulty: 'Intermediate',
    estimatedSessions: 6,
    modules: [],
    order: 1,
  },
  {
    id: 'tool-11-02',
    name: 'Prowler',
    description: 'AWS security assessment. Check AWS accounts against security best practices and compliance.',
    domainId: 'domain-11',
    category: 'Assessment',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 2,
  },
  {
    id: 'tool-11-03',
    name: 'ScoutSuite',
    description: 'Multi-cloud security auditing. Assess cloud environments for security and configuration issues.',
    domainId: 'domain-11',
    category: 'Assessment',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 3,
  },
  {
    id: 'tool-11-04',
    name: 'AWS Security Hub',
    description: 'Centralized security and compliance overview. Aggregated security alerts and status.',
    domainId: 'domain-11',
    category: 'Dashboard',
    difficulty: 'Intermediate',
    estimatedSessions: 4,
    modules: [],
    order: 4,
  },
  {
    id: 'tool-11-05',
    name: 'Docker Scout',
    description: 'Container security analysis. Vulnerability scanning and risk assessment for Docker images.',
    domainId: 'domain-11',
    category: 'Container Security',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 5,
  },
  {
    id: 'tool-11-06',
    name: 'Checkov',
    description: 'Infrastructure as Code security scanner. Detect security misconfigurations in Terraform, CloudFormation, and Kubernetes.',
    domainId: 'domain-11',
    category: 'IaC Security',
    difficulty: 'Intermediate',
    estimatedSessions: 6,
    modules: [],
    order: 6,
  },
  {
    id: 'tool-11-07',
    name: 'Docker',
    description: 'Container platform. Understand container fundamentals for security scanning and deployment.',
    domainId: 'domain-11',
    category: 'Platform',
    difficulty: 'Beginner',
    estimatedSessions: 4,
    modules: [],
    order: 7,
  },
]

// Domain 12 Tools
domain12.tools = [
  {
    id: 'tool-12-01',
    name: 'Python',
    description: 'Programming language for security automation. Write scripts for log analysis, data processing, and task automation.',
    domainId: 'domain-12',
    category: 'Programming',
    difficulty: 'Beginner',
    estimatedSessions: 8,
    modules: [],
    order: 1,
  },
  {
    id: 'tool-12-02',
    name: 'Bash',
    description: 'Shell scripting for automation. Automate repetitive tasks, process log output, and system administration.',
    domainId: 'domain-12',
    category: 'Scripting',
    difficulty: 'Beginner',
    estimatedSessions: 6,
    modules: [],
    order: 2,
  },
  {
    id: 'tool-12-03',
    name: 'PowerShell',
    description: 'Windows task automation and configuration. Manage Windows environments and automate administration.',
    domainId: 'domain-12',
    category: 'Scripting',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 3,
  },
  {
    id: 'tool-12-04',
    name: 'Git',
    description: 'Version control system. Track changes to scripts, document automation projects, and collaborate.',
    domainId: 'domain-12',
    category: 'Version Control',
    difficulty: 'Beginner',
    estimatedSessions: 4,
    modules: [],
    order: 4,
  },
  {
    id: 'tool-12-05',
    name: 'Jupyter',
    description: 'Interactive computing environment. Create and share documents with live code, visualizations, and narrative text.',
    domainId: 'domain-12',
    category: 'Development',
    difficulty: 'Intermediate',
    estimatedSessions: 5,
    modules: [],
    order: 5,
  },
  {
    id: 'tool-12-06',
    name: 'jq',
    description: 'JSON processor. Filter and transform JSON data from APIs, logs, and security tools.',
    domainId: 'domain-12',
    category: 'Data Processing',
    difficulty: 'Intermediate',
    estimatedSessions: 4,
    modules: [],
    order: 6,
  },
]

export const domains: Domain[] = [
  domain01,
  domain02,
  domain03,
  domain04,
  domain05,
  domain06,
  domain07,
  domain08,
  domain09,
  domain10,
  domain11,
  domain12,
];

export const allTools: Tool[] = domains.flatMap(domain => domain.tools);

export const getToolById = (toolId: string): Tool | undefined =>
  allTools.find(tool => tool.id === toolId);

export const getDomainById = (domainId: string): Domain | undefined =>
  domains.find(domain => domain.id === domainId);

const curriculum = {
  domain01,
  domain02,
  domain03,
  domain04,
  domain05,
  domain06,
  domain07,
  domain08,
  domain09,
  domain10,
  domain11,
  domain12,
};

export default curriculum;