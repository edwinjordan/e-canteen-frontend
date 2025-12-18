export interface IGetListAssessmentsResponse {
	success: boolean;
	code: number;
	errors: null;
	data: PlanningAssessementType[];
	page: PageInfo;
	links: Links;
}

export interface IPKATRequestForm {
	tahun: number;
	nama: string;
	status: number;
	audit: AuditUnit[];
}

interface PageInfo {
	currentPage: number;
	perPage: number;
	from: number;
	to: number;
	total: number;
	lastPage: number;
	pageCount: number;
}

interface Links {
	first: string;
	prev: string | null;
	next: string | null;
	last: string;
}

interface Auditor {
	pegawaiId: string;
	sort: number;
}

interface Budget {
	rincian: string;
	keterangan: string;
	biaya: string;
}

interface AuditPlanItem {
	jenisKegiatanId: string;
	tipeId: string;
	start: string;
	duration: number;
	end: string;
	judul: string;
	lingkup: string;
	keterangan: string;
	auditeId: string;
	auditor: Auditor[];
	budget: Budget[];
	totalBudget: number;
	auditTypes: string[];
}

interface AuditUnit {
	auditeId: string;
	auditeName: string;
	auditPlan: AuditPlanItem[];
}
