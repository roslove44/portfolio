import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { join } from "path";
import { RESUMES } from "@/data/constants";
import { resumeLinkHeader } from "@/utils/resume-links";

const NOT_FOUND_ASCII = `
    ┌──────────────────────────────────────────────┐
    │                                              │
    │   404 — Resume not found                     │
    │                                              │
    │   It's not a bug, it's a feature.            │
    │   The resume is deployed on /dev/null.       │
    │                                              │
    │   In the meantime:                           │
    │                                              │
    │   $ git commit -m "add resume"               │
    │   > error: nothing to commit                 │
    │   > (just like my work-life balance)         │
    │                                              │
    │   Try again later. Or hire me to fix it.     │
    │                                              │
    └──────────────────────────────────────────────┘
`;

// Serves a CV PDF from public/ inline, or a plain-text 404 when the file is missing
export async function resumePdfResponse(locale: keyof typeof RESUMES): Promise<NextResponse> {
	const { file: fileName, downloadName } = RESUMES[locale];
	const filePath = join(process.cwd(), "public", fileName);

	try {
		const file = await readFile(filePath);
		return new NextResponse(file, {
			headers: {
				"Content-Type": "application/pdf",
				"Content-Disposition": `inline; filename="${downloadName}"`,
				Link: resumeLinkHeader(locale),
			},
		});
	} catch {
		return new NextResponse(NOT_FOUND_ASCII, {
			status: 404,
			headers: { "Content-Type": "text/plain; charset=utf-8" },
		});
	}
}
