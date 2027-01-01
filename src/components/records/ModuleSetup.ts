import {
	CellStyleModule,
	CustomFilterModule,
	DateFilterModule,
	ModuleRegistry,
	NumberFilterModule,
	PaginationModule,
	QuickFilterModule,
	RowAutoHeightModule,
	TextFilterModule,
	ValidationModule
} from "ag-grid-community";

ModuleRegistry.registerModules([
	QuickFilterModule,
	ValidationModule,
	PaginationModule,
	CellStyleModule,
	TextFilterModule,
	NumberFilterModule,
	RowAutoHeightModule,
	CustomFilterModule,
	DateFilterModule,
	// import ValidationModule in dev environment, which reports in the console when the table is missing a required module for certain functionality
	...(import.meta.env.DEV ? [ValidationModule] : [])
]);
