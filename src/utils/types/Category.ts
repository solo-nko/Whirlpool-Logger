import { DateTime } from "luxon";
import { ulid, type ULID } from "ulid";
import type { IStatus } from "@/utils/types/IStatus.ts";
import type { DefaultField } from "@/utils/DefaultFieldUtils.ts";
import type { IField } from "@/utils/types/IField.ts";
import type { ITag } from "@/utils/types/ITag.ts";

abstract class CategoryBase<TDate, TStatus> {
	id: ULID;
	/** Title of the category. */
	name: string;
	/** Default fields that have been modified */
	modifiedFields: DefaultField[];
	/** User-created fields */
	extraFields: IField[];
	displayOrder?: number;
	availableStatuses: TStatus[];
	tags: ITag[];
	color?: string;
	syncCode?: string;
	unsyncedChanges: boolean;
	updatedOn: TDate;
	createdOn: TDate;
	/** Date when the category was deleted. Null indicates it has not been deleted. */
	deletedOn: TDate | null;

	constructor(inputName: string, inputCreationDate: TDate) {
		this.id = ulid();
		this.name = inputName;
		this.modifiedFields = [];
		this.extraFields = [];
		this.displayOrder = 5;
		this.availableStatuses = [];
		this.tags = [];
		this.unsyncedChanges = true;
		this.updatedOn = inputCreationDate;
		this.createdOn = inputCreationDate;
		this.deletedOn = null;
	}
}

class DatabaseCategory extends CategoryBase<string, IStatus> {}
class ClientCategory extends CategoryBase<DateTime, IStatus> {}

export { DatabaseCategory, ClientCategory };
