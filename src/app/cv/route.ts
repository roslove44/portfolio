import { RESUMES } from "@/data/constants";
import { resumePdfResponse } from "@/utils/resume-pdf";

export function GET() {
	return resumePdfResponse(RESUMES.fr.file, RESUMES.fr.downloadName);
}
