<script setup lang="ts">
import useCategoriesStore from "@/stores/categories.ts";
import useSettingsStore from "@/stores/settings.ts";

const AsyncWhirlpoolTableAg = defineAsyncComponent(
	() => import("@/components/records/WhirlpoolTableAg.vue")
);

const categoriesStore = useCategoriesStore();
const settingsStore = useSettingsStore();
const getInitialCategory = () => {
	let initialCategory = categoriesStore.clientCategories[0]?.id ?? "";
	if (settingsStore.defaultTableCategory) {
		const findDefault = categoriesStore.clientCategories.find(
			(category) => category.id === settingsStore.defaultTableCategory
		);
		if (findDefault) initialCategory = findDefault.id;
	}
	return initialCategory;
};
const currentTab = ref<string>(getInitialCategory());
</script>

<template>
	<VContainer>
		<VRow class="justify-center">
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
				<VCard>
					<VTabsWindow v-model="currentTab">
						<VTabsWindowItem
							v-for="category in categoriesStore.clientCategories"
							:key="category.id"
							:value="category.id"
						>
							<AsyncWhirlpoolTableAg :category-id="category.id" />
						</VTabsWindowItem>
					</VTabsWindow>
				</VCard>
			</VCol>
		</VRow>
	</VContainer>
</template>

<style scoped></style>
