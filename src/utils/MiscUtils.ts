// import { deepToRaw } from "vuetify/lib/util/helpers.mjs";
import { DateTime } from "luxon";
import type { ClientWhirlpoolLog } from "@/utils/types/WhirlpoolLog.ts";
import { FieldType, type IField } from "@/utils/types/IField.ts";

/**
 * Takes a variable name and transforms it by capitalizing the first letter and adding a space before subsequent words.
 * @param input Variable name. MUST be camelCase or this won't work correctly.
 */
function TransformVariableName(input: string) {
	const inputArray = input.split("");
	const capitalLettersRegEx = /[A-Z]/;
	const transformedArray = inputArray.map((char, index) => {
		if (index === 0) return char.toUpperCase();
		if (capitalLettersRegEx.test(char)) return ` ${char}`;
		return char;
	});
	return transformedArray.join("");
}

/** Function for specifically handling Whirlpool field names */
function TransformWhirlpoolFieldName(input: string) {
	const transformedInput = TransformVariableName(input);
	if (transformedInput === "Status Id") return "Status";
	if (transformedInput == "Tag Ids") return "Tags";
	if (transformedInput == "User Updated On") return "Last Updated";
	return transformedInput;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Takes a Vue ref and returns the plain object. Goes deeper than Vue's provided toRaw() function.
 * Taken from https://github.com/vuejs/core/issues/5303#issuecomment-1543596383
 * Funny enough, Vuetify seems to have copied this function as well, as there's one in their helper libraries that's written almost exactly the same way.
 * @param sourceObj Original Vue ref
 */
function DeepToRaw<T extends Record<string, any>>(sourceObj: T): T {
	const objectIterator = (input: any): any => {
		const value = toRaw(unref(input));

		if (Array.isArray(value)) {
			return value.map((item) => objectIterator(item));
		}
		if (DateTime.isDateTime(value)) return value;

		if (value && typeof value === "object") {
			const copy = Object.create(Object.getPrototypeOf(value));
			for (const key of Object.keys(value)) {
				copy[key] = objectIterator(value[key]);
			}
			return copy;
		}
		return value;
	};

	return objectIterator(sourceObj);
}
/* eslint-enable @typescript-eslint/no-explicit-any */

function SortWhirlpoolByUpdated(a: ClientWhirlpoolLog, b: ClientWhirlpoolLog) {
	return a.updatedOn.toMillis() - b.updatedOn.toMillis();
}

function SortWhirlpoolByUserUpdated(a: ClientWhirlpoolLog, b: ClientWhirlpoolLog) {
	const aValue = a.userUpdatedOn ? DateTime.fromISO(a.userUpdatedOn).toMillis() : 1;
	const bValue = b.userUpdatedOn ? DateTime.fromISO(b.userUpdatedOn).toMillis() : 1;
	return aValue - bValue;
}

function HasValue(params: { input: string; fieldName: string }) {
	const { input, fieldName } = params;
	if (input && input.length > 0) return true;
	return `${fieldName} is required.`;
}

function CheckMaxLength(params: { fieldName: string; maxLength: number; input: string }) {
	const { fieldName, maxLength, input } = params;
	if (input.length <= maxLength) return true;
	return `${fieldName} must be ${maxLength} characters or fewer.`;
}

/** Generates an array of validation rules to feed to Vuetify inputs' `rules` prop, based on the information provided via the IField interface. Intended for use with generic fields. */
function GetFieldRules(fieldInfo: IField): ((value: string | undefined) => boolean | string)[] {
	const rules = [];
	if (fieldInfo.required) {
		const hasValue = (value: string | undefined) =>
			HasValue({ input: value ?? "", fieldName: fieldInfo.label ?? "This field" });
		rules.push(hasValue);
	}
	if (fieldInfo.maxLength && fieldInfo.maxLength > 0 && fieldInfo.type === FieldType.TEXT) {
		const withinMaxLength = (value: string | undefined) => {
			if (value === undefined || fieldInfo.maxLength === undefined) return true;
			if (value.length <= fieldInfo.maxLength) return true;
			return `This must be ${fieldInfo.maxLength} characters or less.`;
		};
		rules.push(withinMaxLength);
	}
	return rules;
}

export {
	TransformVariableName,
	TransformWhirlpoolFieldName,
	DeepToRaw,
	SortWhirlpoolByUserUpdated,
	SortWhirlpoolByUpdated,
	HasValue,
	CheckMaxLength,
	GetFieldRules
};
