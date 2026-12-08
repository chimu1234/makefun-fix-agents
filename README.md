[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/chimu1234/makefun-fix-agents/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/chimu1234/makefun-fix-agents/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

# One Sentence That Fixes Coding Agents

A tiny program that writes one system-prompt line for AI coding agents, under 200 characters, targeting a real failure mode: hallucinated library APIs.

Bounty: https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b — $2 total, 10 places, 1st $0.63.
Deadline: **2026-12-09 06:15 Beijing**.

## The sentence

> Before calling any library function, read the installed version's documentation and quote the exact signature you will use; never invent an API from memory.

It closes the loop coding agents otherwise skip: checking a call against the real, installed library before using it, instead of inventing an API from memory.

## Run it

```
node main.ts   # writes output/entry.txt (UTF-8, one line, under 200 characters)
```
