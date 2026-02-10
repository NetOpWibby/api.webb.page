


/*** IMPORT ------------------------------------------- ***/

import { createClient } from "gel";
import { customAlphabet } from "@sitnik/nanoid";
import { dirname, join, resolve } from "@std/path";

/*** UTILITY ------------------------------------------ ***/

const loadEnv = async(): Promise<Record<string, string>> => {
  let envContent;

  try {
    envContent = await Deno.readTextFile(resolve(String(import.meta.dirname), "../.env"));
  } catch {
    envContent = "";
  }

  const env: Record<string, string> = {};

  for (const line of envContent.split("\n")) {
    const trimmed = line.trim();

    if (trimmed && !trimmed.startsWith("#")) {
      const [key, ...valueParts] = trimmed.split("=");
      env[key.trim()] = valueParts.join("=").trim();
    }
  }

  return env;
};

const env = await loadEnv();
const fileRegex = /\w*(.graphql)/g;
const importRegex = /^#\s(import)\s.*(.graphql")/gm;
const dynamicImportRegex = /^#\s(DYNAMIC_IMPORTS)/gm;

/*** EXPORT ------------------------------------------- ***/

export const ALPHABET = customAlphabet("0123456789webWEB_", 15);
export const CLIENT = createClient({ database: Deno.env.get("DATABASE") || "primary" });
export const DEVELOPMENT_MODE = Deno.args.includes("development");
export const KEY_SECRET = String(env["KEY_SECRET"]);
export const PAGINATION_LIMIT = Number(env["PAGINATION_LIMIT"]) || 50;
export const PLATFORM_EMAIL = String(env["PLATFORM_EMAIL"]);
export const PLATFORM_NAME = String(env["PLATFORM_NAME"]);
export const PORT = Number(env["PORT"]) || 3388;
export const PRODUCTION_URL = String(env["PRODUCTION_URL"]);
export const RESEND = String(env["RESEND"]);
export const SCHEMA = importQL(resolve(String(import.meta.dirname), "..", "schema", "schema.graphql"));

export const APP_URL = DEVELOPMENT_MODE ?
  `http://localhost:${PORT + 1}` :
  `https://${PRODUCTION_URL}`;

export const DAY = 24 * 60 * 60;
export const JWT_EXPIRES = 400 * DAY;
export const CSRF_EXPIRES = 7 * DAY;
export const LOGIN_COOKIE = "login";
export const VERSION = await getVersion();

/*** HELPER ------------------------------------------- ***/

async function getVersion() {
  const versionFile = resolve(String(import.meta.dirname), "../version.txt");
  let version = "";

  try {
    version = await Deno.readTextFile(versionFile);
  } catch {
    /*** file must not exist, so create it ***/
    await new Deno.Command("just", { args: ["version"] }).output();
    version = await Deno.readTextFile(versionFile);
  }

  return version.trim();
}

async function importQL(path: string) {
  const programDirectory = join(Deno.cwd(), "program");

  try {
    const decoder = new TextDecoder("utf-8");
    const file = Deno.readFileSync(String(path));
    const imports = decoder.decode(file).match(importRegex) || [];
    const shouldTryDynamicallyImporting = decoder.decode(file).match(dynamicImportRegex) ? true : false;
    let parsedFile = decoder.decode(file);

    /*** import statements in the supplied schema file
         are parsed to dynamically bring in linked files ***/

    imports.map((imp: string) => {
      const matchedFilename: null | Array<string> = imp.match(fileRegex);

      if (!matchedFilename || !matchedFilename.length || matchedFilename.length < 1)
        return;

      const filename = matchedFilename[0];
      const importedFileDecoder = new TextDecoder("utf-8");
      const importedFile = Deno.readFileSync(join(dirname(String(path)), filename));
      const decodedFile = importedFileDecoder.decode(importedFile);

      parsedFile = parsedFile.replace(imp, decodedFile);
    });

    /*** with dynamic importing, we just look inside the `program`
         directory to find `.graphql` files and automatically bring
         them in, if `# DYNAMIC_IMPORTS` exists in `schema.graphql` ***/

    if (shouldTryDynamicallyImporting) {
      const graphqlFiles = [];

      for await (const dirEntry of Deno.readDir(programDirectory)) {
        const { isDirectory } = dirEntry;

        if (isDirectory) {
          const DIR = join(programDirectory, dirEntry.name);

          for await (const dirEntry of Deno.readDir(DIR)) {
            const { isFile } = dirEntry;

            if (isFile && dirEntry.name.match(/\w*(.graphql)/g))
              graphqlFiles.push(join(DIR, dirEntry.name));
          }
        }
      }

      for (const file of graphqlFiles) {
        const importedFileDecoder = new TextDecoder("utf-8");
        const importedFile = Deno.readFileSync(file);
        const decodedFile = importedFileDecoder.decode(importedFile);
        const insertPosition = parsedFile.indexOf("# DYNAMIC_IMPORTS");

        if (insertPosition !== -1) {
          parsedFile =
            parsedFile.substring(0, insertPosition) +
            decodedFile +
            parsedFile.substring(insertPosition);
        }
      }
    }

    return parsedFile;
  } catch(parseError) {
    throw parseError;
  }
}
