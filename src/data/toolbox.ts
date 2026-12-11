export type Tool = { name: string; mark: string; description: string; related: string[] };
type Group = { category: string; tools: Tool[] };

function tool(name: string, mark: string, description: string, ...related: string[]): Tool {
  return { name, mark, description, related };
}

export const toolbox: Group[] = [
  { category: 'Frontend', tools: [
    tool('React', '⚛', 'Builds interfaces from reusable, stateful components.', 'Next.js', 'TypeScript'),
    tool('Next.js', 'N', 'A React framework for routing, rendering and static export.', 'React', 'Vercel'),
    tool('TypeScript', 'TS', 'Adds type checking to JavaScript applications.', 'React', 'JavaScript'),
    tool('Tailwind CSS', '≈', 'Utility classes for responsive layouts and styling.', 'CSS3', 'React'),
    tool('HTML5', '</>', 'Defines semantic document structure and native controls.', 'CSS3', 'JavaScript'),
    tool('CSS3', '#', 'Controls layout, typography, theming and motion.', 'HTML5', 'Tailwind CSS'),
    tool('JavaScript', 'JS', 'Drives browser interactions and server-side applications.', 'Node.js', 'TypeScript'),
  ] },
  { category: 'Backend', tools: [
    tool('Spring Boot', 'SB', 'Builds Java services and REST APIs.', 'Java', 'PostgreSQL'),
    tool('Java', 'J', 'A typed language for applications and services.', 'Spring Boot', 'Kotlin'),
    tool('Django', 'dj', 'A Python framework with models, views and authentication.', 'Python', 'PostgreSQL'),
    tool('Python', 'Py', 'A general-purpose language used in ProbeTect’s backend.', 'Django', 'Google Gemini API'),
    tool('Node.js', '⬡', 'Runs JavaScript on the server.', 'Express.js', 'JavaScript'),
    tool('Express.js', 'ex', 'Handles HTTP routes and middleware for Node.js.', 'Node.js', 'JavaScript'),
    tool('PHP', 'php', 'A server-side language for dynamic web applications.', 'MySQL', 'HTML5'),
  ] },
  { category: 'Databases', tools: [
    tool('PostgreSQL', 'Pg', 'A relational database for application records.', 'SQL', 'Supabase'),
    tool('MySQL', 'My', 'A relational database queried with SQL.', 'SQL', 'PHP'),
    tool('SQL', 'SQL', 'Queries, joins and updates relational data.', 'PostgreSQL', 'MySQL'),
  ] },
  { category: 'Cloud', tools: [
    tool('Supabase', 'ϟ', 'Hosted PostgreSQL with authentication and storage.', 'PostgreSQL', 'Next.js'),
    tool('Vercel', '▲', 'Hosts web applications and deployment previews.', 'Next.js', 'GitHub'),
    tool('Render', 'R', 'Runs hosted web services such as the ProbeTect demo.', 'Django', 'GitHub'),
  ] },
  { category: 'AI', tools: [tool('Google Gemini API', '✦', 'Generates quiz questions and learning feedback in ProbeTect.', 'Django', 'Python')] },
  { category: 'Testing', tools: [
    tool('Vitest', 'Vt', 'Runs fast unit and integration tests.', 'TypeScript', 'Playwright'),
    tool('Playwright', 'Pw', 'Checks end-to-end browser workflows.', 'Vitest', 'TypeScript'),
  ] },
  { category: 'Developer tools', tools: [
    tool('Git', '⑂', 'Tracks changes and branches in a codebase.', 'GitHub', 'Vercel'),
    tool('GitHub', 'GH', 'Hosts repositories and collaborative code reviews.', 'Git', 'GitHub API & OAuth'),
    tool('GitHub API & OAuth', '{}', 'Connects accounts and reads repository metadata in Gister.', 'GitHub', 'Next.js'),
    tool('ServiceNow', 'Sn', 'Supports the reporting workflows in UDDNRS.', 'JavaScript', 'React'),
  ] },
  { category: 'Languages', tools: [
    tool('C', 'C', 'A compiled language for systems programming.', 'Java', 'Kotlin'),
    tool('Kotlin', 'Kt', 'A typed language with Java interoperability.', 'Java', 'Spring Boot'),
  ] },
];
