import { resumePdfResponse } from "@/utils/resume-pdf";

export function GET() {
	return resumePdfResponse("en");
}
