# Create applications with the Copilot CLI

<img src="https://octodex.github.com/images/Professortocat_v2.png" align="right" height="200px" />

Hey mariabarba-dev!

Mona here. I'm done preparing your exercise. Hope you enjoy! 💚

Remember, it's self-paced so feel free to take a break! ☕️

[![](https://img.shields.io/badge/Go%20to%20Exercise-%E2%86%92-1f883d?style=for-the-badge&logo=github&labelColor=197935)](https://github.com/mariabarba-dev/skills-create-applications-with-the-copilot-cli/issues/1)

---

## Calculator CLI

A simple Node.js CLI calculator was added at `src/calculator.js`.

Supported operations (commands):

- add <a> <b> — addition (a + b)
- sub <a> <b> — subtraction (a - b)
- mul <a> <b> — multiplication (a * b)
- div <a> <b> — division (a / b) (division by zero is an error)

Usage examples:

- Run with node:

  node src/calculator.js add 2 3    # => 5

- Run via npm script:

  npm run start -- add 2 3         # => 5

- Install locally for convenient use (requires npm):

  npm link
  calculator add 2 3               # => 5

- Show help:

  node src/calculator.js --help

The CLI prints the numeric result to stdout to make it script-friendly.

---

