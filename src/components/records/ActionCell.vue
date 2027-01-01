<script setup lang="ts">
import type { ICellRendererParams } from "ag-grid-community";
import type { ClientWhirlpoolLog } from "@/utils/types/WhirlpoolLog.ts";

interface ActionCellProps extends ICellRendererParams<ClientWhirlpoolLog> {
	onEdit: (rowData: ClientWhirlpoolLog | undefined) => void;
	onDelete: (rowData: ClientWhirlpoolLog | undefined) => void;
}

const { params } = defineProps<{ params: ActionCellProps }>();
</script>

<template>
	<VBtnGroup>
		<VBtn icon="$edit" @click="params.onEdit(params.data)" />
		<VBtn icon="$trash" @click="params.onDelete(params.data)" />
	</VBtnGroup>
</template>

<style scoped></style>
