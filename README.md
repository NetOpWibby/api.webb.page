# api

> My Personal API



## Setup

Create the database and new default branch:

```sh
gel instance create webb
gel --instance webb branch switch --create primary
gel project init --server-instance webb --link
```

Delete old default branch:

```sh
gel

  DROP BRANCH main;
  \quit
```

When upgrading Gel, you might need to re‑create the `main` branch (it can be safely removed again once the upgrade is complete though).

If you get hit with a connection issue, this should work:

```sh
gel instance restart webb
```



## Schema Updates

```sh
# whenever you make changes to the schema, run…
gel migration create

# …then, apply changes
gel migrate

# query builder
bunx @gel/generate edgeql-js --target deno

# generate typings
bunx @gel/generate interfaces
```



## UI

To view the database via the embedded UI:

```sh
gel ui --print-url
```
