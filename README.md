# fab0 documentation

fab0 runs multi-step work across AI sessions, people and tools. You describe how your work should move: what starts
it, who or what does each stage, and who decides. fab0 keeps that as a line, hands each stage to the person, agent,
script or service you chose, and shows where every job stands.

📖 **Read the docs at [docs.fab0.dev](https://docs.fab0.dev).**

## Start in four steps

1. **Add the fab0 connector.**
   - claude.ai: Settings → Connectors, add a custom connector named `fab0` at `https://mcp.faboo.dev/mcp`, and press
     Connect.
   - Claude Code: `/plugin marketplace add fabtend/claude-plugin`, then `/plugin install fab0@fab0`.
2. **Say "set up fab0"** and sign in with your email. Your first sign-in makes your organization, with one project.
3. **Make a line with Claude,** from a template or from your own words.
4. **Start a practice job** where you play every stage by hand.

The [Quickstart](https://docs.fab0.dev/quickstart/) walks through each step.

fab0's tools can call services, send email and delete things, and fab0 adds no confirmation of its own to a tool
call. Read [what fab0 can do in your name](https://docs.fab0.dev/concepts/#what-fab0-can-do-in-your-name) before you
connect it.

## Documentation

| Page | What it covers |
| --- | --- |
| [Quickstart](https://docs.fab0.dev/quickstart/) | Add the connector, sign in, make a line, finish a practice job, and troubleshooting |
| [Concepts](https://docs.fab0.dev/concepts/) | Lines, stages, jobs, ideas, roles and workers, and what fab0 can do in your name |

## More about fab0

- [fab0.dev](https://fab0.dev): what fab0 is for, and who it is for
- [app.faboo.dev](https://app.faboo.dev): the web app
- [The fab0 plugin for Claude Code](https://github.com/fabtend/claude-plugin)
- The JSON Schemas of [a line](https://schema.fab0.dev/pipeline.v3.json),
  [a project file](https://schema.fab0.dev/project.v3.json) and
  [the message a worker reads](https://schema.fab0.dev/envelope.v7.json)
- [The privacy notice](https://fab0.dev/legal/privacy-policy) and
  [the terms and conditions](https://fab0.dev/legal/terms-and-conditions)

## Get support

Write to [hello@fab0.dev](mailto:hello@fab0.dev). If a page is wrong,
[open an issue](https://github.com/fabtend/fab0-docs/issues) with the page and what you expected to read. The pages
are in [`src/content/docs/`](src/content/docs/), and pull requests that fix them are welcome.
