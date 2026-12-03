import { useObservable } from "@vueuse/rxjs";
import { DateTime } from "luxon";
import { from } from "rxjs";
import { liveQuery } from "dexie";
import LoggerDatabase from "@/utils/database/LoggerDatabase.ts";
import { ClientWhirlpoolLog, DatabaseWhirlpoolLog } from "@/utils/types/WhirlpoolLog.ts";

const useWhirlpoolStore = defineStore("whirlpool-store", () => {
	const databaseWhirlpools = useObservable<DatabaseWhirlpoolLog[]>(
		from(liveQuery(async () => LoggerDatabase.whirlpools.toArray()))
	);

	const clientWhirlpools = computed<ClientWhirlpoolLog[]>(() => {
		const stored = databaseWhirlpools.value;
		if (stored) {
			return stored.map((log): ClientWhirlpoolLog => {
				return {
					...log,
					deletedOn: log.deletedOn ? DateTime.fromISO(log.deletedOn) : null,
					updatedOn: DateTime.fromISO(log.updatedOn),
					createdOn: DateTime.fromISO(log.createdOn)
				};
			});
		}
		return [];
	});

	return { databaseWhirlpools, clientWhirlpools };
});

export default useWhirlpoolStore;
