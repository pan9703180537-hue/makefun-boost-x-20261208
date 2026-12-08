# Boost X entry — make.fun bounty

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261207-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261207-2000/pan9703180537-hue/makefun-boost-x-20261208/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261207-2000/pan9703180537-hue/makefun-boost-x-20261208/reward.svg)

This repository is my entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261207-2000).

## What the entry is

The entry itself is a post on X by [@pnxioxio](https://x.com/pnxioxio):
a quote of a post by [@makefunai](https://x.com/makefunai), written in its
own words, carrying make.fun and my make.fun play code, with my like on the
make.fun post it answers. The post's address is listed in
[`POSTS.json`](POSTS.json) at the root of this repository.

## What the program does

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the
repository root, checks that it holds a list of one to four X post
addresses, and copies the file byte for byte to `POSTS.json` in the output
directory, exiting with code 0. Nothing the program writes is scored: the
house reads `POSTS.json` from this repository and the post's counts from X.

Run it locally the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then identical to this repository's `POSTS.json`.

## License

MIT — see [`LICENSE`](LICENSE).
