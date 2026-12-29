import { existsSync } from "node:fs";
import { join } from "node:path";

/** The resume button appears only when public/resume.pdf exists, so it can never be a dead link. */
export const hasResume = existsSync(join(process.cwd(), "public", "resume.pdf"));
