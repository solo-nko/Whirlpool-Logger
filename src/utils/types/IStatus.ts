import type { ULID } from "ulid";

export type IStatus = {
	id: ULID;
	/** The name of the status. */
	name: string;
	/** A description of the status. */
	description?: string;
	displayOrder?: number;
	/** A color to assign to the status, stored as hex string. */
	color?: string;
	/** When the status was deleted, stored as an ISO8601 string. A value of null indicates the status is not deleted. */
	deletedOn: string | null;
	/** When the status was created, stored as an ISO8601 string. */
	createdOn: string;
};

export type IEditingStatus = IStatus & {
	updated: boolean;
	deleted: boolean;
};
