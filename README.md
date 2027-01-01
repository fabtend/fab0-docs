# Faboo documentation

Faboo runs your repeated work the same way each time, and shows what happened. You write the work down once, as a line:
its steps, their checks, and the gates where you decide. Each time through it is a run. Your agent works the steps, and
Faboo keeps the record.

**Read the docs at [docs.fab0.dev](https://docs.fab0.dev).**

## Start in four steps

1. **Install Faboo.**
   - Claude Code: `/plugin install faboo --marketplace fabtend/claude-plugin`. In a terminal:
     `claude plugin install faboo --marketplace fabtend/claude-plugin`.
   - claude.ai: Settings → Connectors, add a custom connector named `faboo` at `https://mcp.faboo.dev/mcp`, leave the
     OAuth fields empty, and press Connect.
2. **Get a line.** Pick one in the [Library](https://app.faboo.dev/library) and paste its `/faboo:build install` command.
   Or type `/faboo:build` and make one with Claude.
3. **Run it,** with `/faboo:run`. You sign in the first time.
4. **Answer at the gate,** and read the report.

The [Quickstart](https://docs.fab0.dev/quickstart/) walks through each step.

With Faboo connected, your AI assistant acts as you. Read
[what Faboo can do in your name](https://docs.fab0.dev/concepts/#what-faboo-can-do-in-your-name) before you connect it.

## Documentation

| Page | What it covers |
| --- | --- |
| [Quickstart](https://docs.fab0.dev/quickstart/) | Install, sign in, get a line, finish a first run, and troubleshooting |
| [Concepts](https://docs.fab0.dev/concepts/) | Lines, steps, gates, runs, reports and the Library, and what Faboo can do in your name |

## More about Faboo

- [fab0.dev](https://fab0.dev): what Faboo is for, and who it is for
- [app.faboo.dev](https://app.faboo.dev): the web app
- [The Faboo plugin for Claude Code](https://github.com/fabtend/claude-plugin)
- [Faboo's ready-made lines](https://github.com/fabtend/home)
- The JSON Schemas of [a line](https://schema.faboo.dev/line.v3.json) and [a card](https://schema.faboo.dev/card.v1.json)
- [The privacy notice](https://fab0.dev/legal/privacy-policy) and
  [the terms and conditions](https://fab0.dev/legal/terms-and-conditions)

## Get support

Write to [hello@fab0.dev](mailto:hello@fab0.dev). If a page is wrong,
[open an issue](https://github.com/fabtend/fab0-docs/issues) with the page and what you expected to read. The pages
are in [`src/content/docs/`](src/content/docs/), and pull requests that fix them are welcome.
