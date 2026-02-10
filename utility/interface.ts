


/*** EXPORT ------------------------------------------- ***/

export interface DetailObject {
  created?: Date;
  id?: string;
  updated?: Date;
  [key: string]: unknown;
}

export interface LooseObject {
  [key: string]: unknown;
}

export type SearchResponse = Promise<{
  detail: Array<DetailObject> | null,
  pageInfo: {
    cursor: string | null,
    hasNextPage: boolean,
    hasPreviousPage: boolean
  }
}>;

export type StandardBooleanResponse = Promise<{ success: boolean }>;
export type StandardResponse = Promise<{ detail: DetailObject | null, error?: { code: string; message: string; }}>;

export type StandardPlentyResponse = Promise<{
  detail: Array<DetailObject> | null,
  pageInfo: {
    cursor: string | null,
    hasNextPage: boolean,
    hasPreviousPage: boolean
  }
}>;
