import { DateTime } from "luxon";
import type { HTMLContent } from "@tiptap/vue-3";

export default class Note {
	/** ID generated as a UNIX timestamp. */
	id: number;
	title?: string;
	updatedOn: string;
	createdOn: string;
	/** Actual notes content. Should be formatted in HTML. */
	content: HTMLContent;
	/** Notes content, with all formatting stripped */
	plainContent: string;
	sortOrder?: number;

	constructor(inputContent?: string, inputTitle?: string) {
		this.content = inputContent || "";
		this.plainContent = "";
		const now = DateTime.now();
		this.id = Math.floor(now.toSeconds());
		this.createdOn = now.toISO();
		this.updatedOn = now.toISO();
		this.title = inputTitle;
	}
}
