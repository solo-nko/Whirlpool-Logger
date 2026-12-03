import { liveQuery } from "dexie";
import { DateTime } from "luxon";
import { defineStore } from "pinia";
import { useObservable } from "@vueuse/rxjs";
import { from } from "rxjs";
import { computed } from "vue";
import LoggerDatabase from "@/utils/database/LoggerDatabase.ts";
import { ClientCategory, type DatabaseCategory } from "@/utils/types/Category.ts";

const useCategoriesStore = defineStore("category-store", () => {
	const databaseCategories = useObservable<DatabaseCategory[]>(
		from(liveQuery(async () => LoggerDatabase.categories.toArray()))
	);
	const clientCategories = computed<ClientCategory[]>(() => {
		const stored = databaseCategories.value;
		if (stored) {
			return stored
				.map((category): ClientCategory => {
					return {
						...category,
						deletedOn:
							category.deletedOn === null
								? category.deletedOn
								: DateTime.fromISO(category.deletedOn),
						updatedOn: DateTime.fromISO(category.updatedOn),
						createdOn: DateTime.fromISO(category.createdOn)
					};
				})
				.sort((cat1, cat2) => {
					// sort based on defined order
					if (cat1.displayOrder === undefined && cat2.displayOrder === undefined) return 0;
					if (cat1.displayOrder === undefined) return 1;
					if (cat2.displayOrder === undefined) return -1;
					return cat1.displayOrder - cat2.displayOrder;
				});
		}
		return [];
	});

	return { databaseCategories, clientCategories };
});

export default useCategoriesStore;
