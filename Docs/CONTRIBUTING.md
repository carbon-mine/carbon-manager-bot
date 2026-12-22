# Contributing to Carbon Mine

Thanks for helping improve Carbon Mine! You can report a bug, suggest a feature, improve documentation, review a pull request, or submit a fix. If you're interested in becoming a maintainer, reach out to the project maintainers on GitHub.

## Where to start

Find the project you want to work on in [Carbon Mine’s GitHub repositories](https://github.com/orgs/carbon-mine/repositories). Check its README for setup instructions and search the **Issues** tab for related reports or proposals.

If someone has already opened an issue, add any new information there. For a new feature, open an issue describing the problem, who it affects, and how you'd like it to work. A short example helps maintainers understand your proposal.

## Reporting a bug

Open the affected repository’s **Issues** tab and select **New issue**. Use a title that describes what went wrong. Include the following details so someone else can reproduce the problem.

- **Environment** — Your operating system, project version or commit, and relevant tool versions.
- **Steps to reproduce** — Numbered steps, exact commands, and a small code sample or configuration if useful.
- **Expected behavior** — What you thought would happen.
- **Actual behavior** — What happened instead, including any error messages.
- **Additional context** — Workarounds you tried or the last version that worked.

Remove passwords, tokens, and personal information from logs and screenshots before sharing them.

## Submitting a pull request

We use [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow) to review and merge changes.

1. Fork the repository and create a branch from its default branch.
2. Keep your changes focused on one fix or feature.
3. Add or update tests for any behavior you change. For a bug fix, include a test that reproduces the bug when possible.
4. Update the documentation if you change an API, command, configuration option, or setup step.
5. Run the repository’s tests, formatter, and lint checks.
6. Open a pull request against the original repository. Explain what changed, why it matters, and how you tested it. Link any related issues and mention any checks you couldn't run.

## Coding style

Follow the conventions and tooling in the repository you're working on. For Go files, run `gofmt -w` followed by the paths to the files you changed. In a Go module, run `go test ./...` from the module root unless the README gives different instructions.

## License

Unless you explicitly state otherwise, contributions you intentionally submit for inclusion in this project are covered by the [Apache License, Version 2.0](LICENSE.txt). If you have questions about licensing, contact the maintainers before submitting your contribution.

## Acknowledgments

This guide was adapted from the [Draft.js contribution guidelines](https://github.com/facebook/draft-js/blob/a9316a723f9e918afde44dea68b5f9f39b7d9b00/CONTRIBUTING.md).
