import PocketBase, { type RecordService } from "pocketbase";
import type { DatabaseCategory } from "@/utils/types/Category.ts";
import type { DatabaseWhirlpoolLog } from "@/utils/types/WhirlpoolLog.ts";

/** Tweaked version of the database whirlpool type that requires syncCode and omits unsyncedChanges. */
export type ServerWhirlpool = Omit<DatabaseWhirlpoolLog, "unsyncedChanges" | "syncCode" | "id"> & {
	id?: string;
	clientId: string;
	syncCode: string;
};

export type ServerCategory = Omit<
	InstanceType<typeof DatabaseCategory>,
	"unsyncedChanges" | "syncCode" | "id"
> & {
	id?: string;
	clientId: string;
	syncCode: string;
};

interface APIUser {
	syncCode: string;
	syncedOn: string;
}

interface TypedPocketBase extends PocketBase {
	collection(name: string): RecordService;
	collection(name: "whirlpools"): RecordService<ServerWhirlpool>;
	collection(name: "categories"): RecordService<ServerCategory>;
	collection(name: "users"): RecordService<APIUser>;
}

class WhirlpoolAPI {
	instance: TypedPocketBase;
	endpointURL: string | undefined;
	endpointLoaded: boolean;

	constructor() {
		const getEndpointURL = import.meta.env.VITE_API_URL;
		if (getEndpointURL) {
			this.instance = new PocketBase(getEndpointURL) as TypedPocketBase;
			this.endpointURL = getEndpointURL;
			this.endpointLoaded = true;
		} else {
			this.instance = new PocketBase() as TypedPocketBase;
			this.endpointLoaded = false;
		}
	}

	async Authenticate(syncCode: string) {
		return await this.instance
			.collection("users")
			.authWithPassword(syncCode, import.meta.env.VITE_API_PASSWORD);
	}

	async Logout() {
		this.instance.authStore.clear();
	}
}

export { WhirlpoolAPI };
