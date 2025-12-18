export interface PemeriksaanEksternal {
	id: string;
	name: string;
	total: string;
}

export interface PenugasanOnProgress {
	[month: string]: string | number;
}

export interface PerencanaanRealisasi {
	[month: string]: {
		totalPerencanaan: number;
		totalRealisasi: number;
	};
}

export interface RatingTemuan {
	xAxis: Array<{ id: string; name: string }>;
	data: Array<{ id: string; name: string; data: Array<string | number> }>;
}

export interface MonitoringTindakLanjutRekomendasi {
	xAxis: Array<{ id: string; name: string }>;
	data: Array<{ id: string; name: string; data: Array<string | number> }>;
}

export interface AgingTindakLanjut {
	[month: string]: string;
}

export interface ResponseGetAllContentDashboard {
	success: boolean;
	data: {
		totalPenugasan: number;
		totalRekomendasi: number;
		totalAgingTindakLanjut: number;
		totalTipePenugasan: Array<string | { name: string; total: string }>;
		pemeriksaanEksternal: Array<string | { name: string; total: string }>;
		penugasanOnProgress: PenugasanOnProgress;
		perencanaanRealisasi: PerencanaanRealisasi;
		ratingTemuan: RatingTemuan;
		monitoringTindakLanjutRekomendasi: MonitoringTindakLanjutRekomendasi;
		AgingTindakLanjut: AgingTindakLanjut;
	};
}

export interface IComboInternalItem {
	id: string;
	name: string;
}

export interface IResponseComboInternal {
	success: boolean;
	total: number;
	data: IComboInternalItem[];
}

export interface IResponseOnProgress {
	success: boolean;
	data: PenugasanOnProgress;
}

export interface IResponsePlanningAndRealization {
	success: boolean;
	data: PerencanaanRealisasi;
}

export interface IResponseFoundRating {
	success: boolean;
	data: RatingTemuan;
}

export interface IResponseFollowupMonitoring {
	success: boolean;
	data: MonitoringTindakLanjutRekomendasi;
}

export interface IResponseFollowupAgging {
	success: boolean;
	data: AgingTindakLanjut;
}
