


/*** UTILITY ------------------------------------------ ***/

import { System } from "program/system/entry.ts";

/*** EXPORT ------------------------------------------- ***/

export const Mutation = {
};

export const Query = {
  /*** SYSTEM ***/
  ping: new System().ping,
  version: new System().version
};
