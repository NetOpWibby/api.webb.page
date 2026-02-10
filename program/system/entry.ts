

/*** IMPORT ------------------------------------------- ***/

// import * as log from "@std/log";

/*** UTILITY ------------------------------------------ ***/

// import e from "dbschema/index.ts";

import { ALPHABET, /*CLIENT,*/ VERSION } from "utility/constant.ts";
import { LooseObject } from "utility/interface.ts";

/*** EXPORT ------------------------------------------- ***/

export class System {
  private file = `/src${String(import.meta.filename).split("/src")[1]}`;
  private generateSlug = (): string => ALPHABET();
  private query: LooseObject = {};
  private resetQuery = () => this.query = {};

  // count = async(): Promise<number> => {
  //   let documentCount = 0;

  //   try {
  //     const allDocuments = await e.select(e.Customer, () => ({ id: true })).run(client);
  //     documentCount = allDocuments.length;
  //   } catch {
  //     log.warn(`[${this.file}]› Error retrieving document count.`);
  //   }

  //   return documentCount;
  // }
  //

  auth = () => {
    console.log("do auth, login and session");
  }

  ping = () => "pong";
  version = () => VERSION;
}
