import type { ClientWhirlpoolLog } from "@/utils/types/WhirlpoolLog.ts";

export type IHeaderItem = {
	title: string;
	value?: string;
	key?: string;
	sortable?: boolean;
	sortRaw?: (a: ClientWhirlpoolLog, b: ClientWhirlpoolLog) => number;
	align?: "start" | "end" | "center";
	width?: string | number;
	cellProps?: {
		class: string;
	};
	headerProps?: {
		class?: string;
	};
	filter?: (value: unknown, query: string) => boolean;
};
