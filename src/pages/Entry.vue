<script setup lang="ts">
import EntryForm from "@/components/EntryForm.vue";
import useCategoriesStore from "@/stores/categories.ts";
import useSettingsStore from "@/stores/settings.ts";
const categoriesStore = useCategoriesStore();
const settingsStore = useSettingsStore();
const getInitialCategory = () => {
	let initialCategory = categoriesStore.clientCategories[0]?.id ?? "";
	if (settingsStore.defaultEntryCategory) {
		const findDefault = categoriesStore.clientCategories.find(
			(category) => category.id === settingsStore.defaultEntryCategory
		);
		if (findDefault) initialCategory = findDefault.id;
	}
	return initialCategory;
};
const currentTab = ref<string>(getInitialCategory());
</script>

<template>
	<VContainer>
		<VRow justify="center">
			<VTabs v-model="currentTab" mandatory>
				<VTab
					v-for="category in categoriesStore.clientCategories"
					:key="category.id"
					:value="category.id"
				>
					{{ category.name }}
				</VTab>
			</VTabs>
		</VRow>
		<VRow>
			<VCol>
				<VTabsWindow v-model="currentTab">
					<VTabsWindowItem
						v-for="category in categoriesStore.clientCategories"
						:key="category.id"
						:value="category.id"
					>
						<EntryForm :category-id="category.id" />
					</VTabsWindowItem>
				</VTabsWindow>
			</VCol>
		</VRow>
	</VContainer>
</template>

<style scoped></style>
