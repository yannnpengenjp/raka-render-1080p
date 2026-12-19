---
title: No Hardcoded Secret
model: gpt-6-luna
reasoning: low
input: full_diff
conclusion: failure
include:
  - "src/**"
maxBudgetPerRun: 1
---

Fail this check if the pull request diff adds a hardcoded secret in any file under src/: a string literal assigned to a constant or variable named API_KEY, TOKEN, SECRET, PASSWORD, or apiKey/token/secret/password, or any long credential-like literal. Name the file and line. There are no exceptions for test, example, or temporary code. If no such literal is present in the diff, this check passes.
