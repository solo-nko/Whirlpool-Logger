<script setup lang="ts">
import useSettingsStore from "@/stores/settings.ts";
import CategoryDashboard from "@/components/home/CategoryDashboard.vue";
import type { ClientWhirlpoolLog } from "@/utils/types/WhirlpoolLog.ts";
import type { ClientCategory } from "@/utils/types/Category.ts";
import SpiralGraphic from "@/components/home/SpiralGraphic.vue";
const AsyncEntryForm = defineAsyncComponent(() => import("@/components/EntryForm.vue"));

const settingsStore = useSettingsStore();

const isEditModalOpen = ref(false);
const modalEntry = ref<ClientWhirlpoolLog>();
const modalCategory = ref<ClientCategory>();

const openEditModal = (params: { whirlpool: ClientWhirlpoolLog; category: ClientCategory }) => {
	modalEntry.value = params.whirlpool;
	modalCategory.value = params.category;
	isEditModalOpen.value = true;
};

const closeEditModal = () => {
	isEditModalOpen.value = false;
};
</script>

<template>
	<SpiralGraphic class="z-0" />
	<VContainer class="relative z-10">
		<VRow>
			<VCol v-for="(dash, index) in settingsStore.displayedDashboards" :key="index">
				<CategoryDashboard :dashboard="dash" @edit-whirlpool="openEditModal" />
			</VCol>
		</VRow>
	</VContainer>
	<VDialog
		v-if="modalCategory"
		v-model="isEditModalOpen"
		:persistent="!settingsStore.display.mobile"
		scrollable
		no-click-animation
		:fullscreen="settingsStore.display.mobile"
		@keydown="
			(key: KeyboardEvent) => {
				if (key.key === 'Escape') {
					closeEditModal();
				}
			}
		"
	>
		<AsyncEntryForm
			:category-id="modalCategory.id"
			:existing-entry="modalEntry"
			@close="closeEditModal"
		/>
	</VDialog>
</template>
