export interface SheetRow {
rowNumber: number;

linkedinUrl: string;

name?: string;

headline?: string;

location?: string;

status?: string;

note?: string;
}

export interface ProcessedSheetRow {
name: string;

headline: string;

location: string;

note: string;

status: string;
}
