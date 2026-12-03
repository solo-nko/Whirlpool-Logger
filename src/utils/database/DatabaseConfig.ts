import { Dexie, type EntityTable } from "dexie";
import { DateTime } from "luxon";
import { ulid } from "ulid";
import { DatabaseCategory } from "@/utils/types/Category.ts";
import { DatabaseWhirlpoolLog } from "@/utils/types/WhirlpoolLog.ts";

const now = DateTime.now().toISO();
const defaultCategories: DatabaseCategory[] = [
	{
		id: ulid(),
		name: "Games",
		modifiedFields: [
			{ field: "chapter", hideInEntryForm: true, hideInTable: true },
			{ field: "volume", hideInEntryForm: true, hideInTable: true },
			{ field: "progress", hideInEntryForm: false, hideInTable: true },
			{ field: "notes", hideInEntryForm: false, hideInTable: true }
		],
		extraFields: [],
		displayOrder: 1,
		availableStatuses: [
			{
				id: ulid(),
				name: "Playing",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Completed",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Replaying",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Dropped",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Hiatus",
				createdOn: now,
				deletedOn: null
			}
		],
		tags: [],
		updatedOn: now,
		createdOn: now,
		deletedOn: null,
		unsyncedChanges: true
	},
	{
		id: ulid(),
		name: "TV",
		modifiedFields: [
			{ field: "series", hideInEntryForm: true, hideInTable: false },
			{ field: "chapter", rename: "Episode", hideInEntryForm: false, hideInTable: true },
			{ field: "volume", rename: "Season", hideInEntryForm: false, hideInTable: true },
			{ field: "progress", hideInEntryForm: false, hideInTable: true },
			{ field: "notes", hideInEntryForm: false, hideInTable: true },
			{ field: "userUpdatedOn", rename: "Last Updated", hideInEntryForm: false, hideInTable: false }
		],
		extraFields: [],
		displayOrder: 2,
		availableStatuses: [
			{
				id: ulid(),
				name: "Watching",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Completed",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Rewatching",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Dropped",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Hiatus",
				createdOn: now,
				deletedOn: null
			}
		],
		tags: [],
		updatedOn: now,
		createdOn: now,
		unsyncedChanges: true,
		deletedOn: null
	},
	{
		id: ulid(),
		name: "Movies",
		modifiedFields: [
			{ field: "chapter", hideInEntryForm: true, hideInTable: true },
			{ field: "volume", hideInEntryForm: true, hideInTable: true },
			{ field: "progress", hideInEntryForm: false, hideInTable: true },
			{ field: "notes", hideInEntryForm: false, hideInTable: true }
		],
		extraFields: [],
		displayOrder: 3,
		availableStatuses: [
			{
				id: ulid(),
				name: "Watching",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Completed",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Planned",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Dropped",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Hiatus",
				createdOn: now,
				deletedOn: null
			}
		],
		tags: [],
		updatedOn: now,
		createdOn: now,
		deletedOn: null,
		unsyncedChanges: true
	},
	{
		id: ulid(),
		name: "Books",
		modifiedFields: [
			{ field: "volume", rename: "Book", hideInEntryForm: false, hideInTable: true },
			{ field: "chapter", hideInEntryForm: true, hideInTable: true },
			{ field: "progress", hideInEntryForm: false, hideInTable: true },
			{ field: "notes", hideInEntryForm: false, hideInTable: true }
		],
		extraFields: [],
		displayOrder: 4,
		availableStatuses: [
			{
				id: ulid(),
				name: "Reading",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Completed",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Rereading",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Dropped",
				createdOn: now,
				deletedOn: null
			},
			{
				id: ulid(),
				name: "Hiatus",
				createdOn: now,
				deletedOn: null
			}
		],
		tags: [],
		updatedOn: now,
		createdOn: now,
		deletedOn: null,
		unsyncedChanges: true
	}
];

class DatabaseConfig extends Dexie {
	whirlpools!: EntityTable<DatabaseWhirlpoolLog, "id">;
	categories!: EntityTable<DatabaseCategory, "id">;

	constructor() {
		super("LoggerDB");
		this.version(1).stores({
			// TODO: generate this from the class member names
			whirlpools:
				"id, categoryId, title, status, chapter, volume, series, progress, rating, notes, syncCode, unsyncedChanges, extraFieldValues, tags, deletedOn, userUpdatedOn, updatedOn, createdOn",
			categories:
				"id, name, modifiedFields, extraFields, displayOrder, availableStatuses, tags, color, syncCode, unsyncedChanges, updatedOn, createdOn, deletedOn"
		});

		this.on("populate", async function (transaction) {
			await transaction.table("categories").bulkAdd(defaultCategories);
		});

		this.whirlpools.mapToClass(DatabaseWhirlpoolLog);
		this.categories.mapToClass(DatabaseCategory);
	}
}

export default DatabaseConfig;
