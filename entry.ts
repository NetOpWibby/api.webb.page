


/*** IMPORT ------------------------------------------- ***/

import { cors } from "@http/interceptor/cors";
import { GraphQLHTTP } from "alpha";
import { green, magenta, underline } from "@std/fmt/colors";
import { intercept } from "@http/interceptor/intercept";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { STATUS_CODE } from "@std/http/status";

import dedent from "@netopwibby/dedent";
import * as log from "@std/log";

/*** UTILITY ------------------------------------------ ***/

import { DEVELOPMENT_MODE, PORT, SCHEMA, VERSION } from "utility/constant.ts";
import { Mutation, Query } from "schema/resolver.ts";

const schema = makeExecutableSchema({
  resolvers: { Mutation, Query },
  typeDefs: await SCHEMA
});

/*** PROGRAM ------------------------------------------ ***/

Deno.serve({
  handler: intercept(async(req) => {
    const { pathname } = new URL(req.url);

    if (req.method === "OPTIONS") {
      return new Response(null, {
        status: STATUS_CODE.NoContent
      });
    }

    return pathname === "/graphql" ?
      await GraphQLHTTP<Request>({
        context: request => ({
          request,
          "x-session": new Headers(req.headers).get("authorization")
        }),
        graphiql: DEVELOPMENT_MODE,
        // TODO: Update `alpha` and bring to JSR
        // @ts-ignore: We’re apparently using two different versions of `graphql`’s GraphQLSchema: 16.12.0 and 16.6.0
        schema
      })(req) :
      Response.json({
        detail: "Please visit documentation on how to use my Personal API",
        status: 200,
        title: "OK",
        url: "https://guide.webb.page"
      });
  }, cors({ allowOrigin: DEVELOPMENT_MODE ? "*" : ["https://webb.page"] })),
  hostname: "0.0.0.0",
  onListen({ port }) {
    console.log(
      dedent`\n
     ┌${repeatCharacter("─", 32)}┐
     │ ${fit("PERSONAL API")} │
     │ ${DEVELOPMENT_MODE ? fit("→ development") : fit("→ production")} │
     │ ${green(fit(VERSION))} │
     └${repeatCharacter("─", 32)}┘
      LOCAL ${magenta(`${underline(`0.0.0.0:${port}`)}`)}
      \n`
    );
    log.debug("booted app");
  },
  port: Number(PORT)
}) as Deno.HttpServer;

/*** HELPER ------------------------------------------- ***/

function fit(input: string) {
  /*** 34 - 4 (border + one space each side) ***/
  const remainingSpace = 30 - input.length;
  return input + " ".repeat(remainingSpace);
}

function repeatCharacter(input: string, repeatAmount: number): string {
  if (!repeatAmount || repeatAmount <= 0)
    return input;

  return input.repeat(repeatAmount);
}
