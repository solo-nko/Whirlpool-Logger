import { DateTime } from "luxon";
import { ulid, type ULID } from "ulid";
import type { IStatus } from "@/utils/types/IStatus.ts";
import type Note from "@/utils/types/Note.ts";
import type { IFieldValue } from "@/utils/types/IFieldValue.ts";
import type { ITag } from "@/utils/types/ITag.ts";

abstract class WhirlpoolBase<TDate> {
	id: ULID;
	/** Category this log belongs to. */
	categoryId: string;
	/** Title of the media. */
	title: string;
	/** Status applied to this log. */
	status?: IStatus;
	/** Small unit of organization, such as an episode or issue. */
	chapter?: number;
	/** Large unit of organization, such as a season. */
	volume?: number;
	/** Series this media belongs to. */
	series?: string;
	/** Progress notes. */
	progress?: string;
	/** User rating. */
	rating?: number;
	/** Notes entered into the TipTap Editor. Should be saved in HTML. */
	notes: Note[];
	/** Sync Code, used for cloud sync. */
	syncCode?: string;
	/** Whether this log has changes that have not been sent to the server yet. */
	unsyncedChanges: boolean;
	/** Values for custom fields. */
	extraFieldValues: IFieldValue[];
	/** IDs of applied tags. */
	tags: ITag[];
	/** When this log was deleted. If null, it should be assumed that it has not been deleted. */
	deletedOn: TDate | null;
	/** Last time this log was updated, as inputted by the user. This is different because the user may not want to update this field. */
	userUpdatedOn?: string;
	/** Last time this log was updated, as observed internally. */
	updatedOn: TDate;
	/** When this log was created. */
	createdOn: TDate;

	protected constructor(inputTitle: string, inputCategoryId: string, inputCreatedOn: TDate) {
		this.id = ulid();
		this.title = inputTitle;
		this.categoryId = inputCategoryId;
		this.notes = [];
		this.unsyncedChanges = true;
		this.extraFieldValues = [];
		this.tags = [];
		this.createdOn = inputCreatedOn;
		this.updatedOn = inputCreatedOn;
		this.deletedOn = null;
	}
}

// Important: This class needs to line up with the DatabaseWhirlpool class. It should have all the same fields as the DatabaseWhirlpool, as well as the same types, except the DateTime properties, which are set to Dates instead.
// see https://dexie.org/docs/Typescript#friend-ts for some potentially interesting ways to employ the Entity class
class DatabaseWhirlpoolLog extends WhirlpoolBase<string> {
	constructor(inputTitle: string, inputCategoryId: string) {
		super(inputTitle, inputCategoryId, DateTime.now().toISO());
	}
}

/** Class for usage around the app */
class ClientWhirlpoolLog extends WhirlpoolBase<DateTime> {
	constructor(inputTitle: string, inputCategoryId: string) {
		super(inputTitle, inputCategoryId, DateTime.now());
	}

	static DateTimeToString(input: DateTime, simple: boolean = false) {
		if (simple) return input.toISODate();
		return input.toISO();
	}

	static DateTimeFromString(input: string): DateTime {
		return DateTime.fromISO(input);
	}
}

export { DatabaseWhirlpoolLog, ClientWhirlpoolLog };
