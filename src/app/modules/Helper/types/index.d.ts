import { StringKey } from 'react-table';
import { StringLocale } from 'yup/lib/locale';

export {};

declare global {
	interface ProcessType {
		prosesId?: string;
		prosesDeskripsi?: string;
		judul: string;
		tujuan: string;
		pendahuluan: string;
		kriteria: string;
		id: string;
		deskripsi: string;
		pegawaiId?: string;
		pegawaiName?: string;
		auditeId?: string;
		auditeName?: string;
		createdAt?: string;
		updatedAt?: string;
		resiko: any;
	}

	interface NotificationType {
		title: string | undefined;
		message: string | undefined;
	}

	interface AuditeesType {
		no: number;
		id: string;
		isaktif: string;
		name: string;
		sort: string;
		kode: string;
		parentName: string;
		kepalaAuditeName: string;
	}

	interface Positions {
		// active: Primitive;
		id: string;
		code: string;
		name: string;
		active: string;
		descriptions: string;
	}

	interface TeamAndMember {
		sort: number;
		pegawaiName: string;
		peagawaiId: string;
	}

	interface Staff {
		id: string;
		name: string;
		no: number;
		telp: string;
		isAktif: string;
		isAuditor: string;
		auditeId: string | null;
		positionsId: string | null;
		photo?: string;
	}

	interface EmployeesType {
		id: string;
		name: string;
		jk: string;
		telp: string;
		isaktif: number;
		isauditor: number;
		username: string;
		password: string;
		auditeName: string;
		auditeId: string;
		positionsName: string;
		positionsId: string;
		photo?: string;
		no?: number;
		users?: any;
	}

	interface ItemRiskCriteria {
		id: string;
		name: string;
		bobot: number;
		isaktif: number;
	}

	interface TableRiskCriteriaType {
		id: string;
		no: number;
		name: string;
		isaktif: string;
	}

	interface RiskCriteria {
		name: string;
		isaktif: number;
		kriteria_resiko: Array<ItemRiskCriteria>;
	}

	interface RiskCriteriaEdit {
		id: string;
		name: string;
		isaktif: number;
		kriteriaResiko: any;
	}

	interface AuditReal {
		auditeName?: string;
		start?: string;
		end?: string;
		fileLink?: string;
		noSt?: string;
		tipeAuditName?: string;
		duration?: string;
	}

	interface SpecialAudite {
		key: React.Key;
		id: string;
		no: number;
		judul: string;
		nilai: number;
		auditeName: string;
		start: string | number;
		end: string | number;
		teamLeadName: string;
		statusName: string;
		statusColor: string;
		auditePath: any;
		budget: number;
		pegawaiName: string;
		createdAt: string;
	}

	interface InitValuesSpecialAudite {
		id?: string;
		tahun: any;
		status: any;
		auditeId: string;
		judul: string;
		start: string;
		end: string;
		duration: string;
		jenisKegiatanId: string;
		tipeId: string;
		lingkup: string;
		keterangan: string;
		auditor?: any;
		budget?: any;
	}

	interface KkaDataTable {
		id: string;
		no: number;
		noSt: string;
		judul: string;
		auditStatusName: string;
		progress: number;
		createdAt: string;
		auditeName?: string;
		auditePath?: any;
	}

	interface Kka {
		noSp?: string;
		judul?: string;
		auditeName?: string;
		start?: string;
		end?: string;
		auditSt?: string;
		auditStart?: string;
		auditEnd?: string;
		data?: any;
		pendahuluan?: string;
		kriteria?: string;
		tujuan?: string;
		auditId?: string;
		approvalKkaStatusName?: string;
	}

	interface RekomendasiType {
		id?: string;
		auditeId: string;
		auditeName?: string;
		deskripsi: string;
	}

	interface ResponseTemuan {
		success?: boolean;
		temuan?: TemuanType[];
	}

	interface AuditPaper {
		AuditeName: string;
		AuditeId: string;
		AuditJudul: string;
		PegawaiName: string;
		ProcessName: string;
		RiskName: string;
		ControlName: string;
		ProcedureName: string;
		Condition: string;
	}

	interface RatingTemuanType {
		rating_temuan_id: string;
		rating_temuan_kode: string;
		rating_temuan_name: string;
		rating_temuan_tipe: number;
		rating_temuan_sort: number;
	}

	interface TemuanType {
		id?: string;
		akarMasalahId?: string;
		judul?: string;
		temuan?: string;
		kondisi?: string;
		akibat?: string;
		kategoriAkibatId?: string;
		pic?: string;
		auditee?: string;
		prosedurId?: string;
		kriteria?: string;
		sebab?: string;
		ratingResikoId: string;
		rekomendasi: Array<RekomendasiType>;
	}

	interface AttachmentTypes {
		dokumen_id: string;
		dokumen_name: string;
		dokumen_path: string;
		dokumen_type: string;
		dokumen_reference: string;
		dokumen_deleted_at: string | null;
		dokumen_created_at: string;
		dokumen_updated_at: string | null;
	}

	interface AuditTemplateListType {
		key: React.Key;
		id: string;
		name: string;
		no: number;
		judul: string;
		createdByName: string;
		updatedAt: string;
	}

	interface NotisiTable {
		id: string;
		task: string;
		date: string;
		auditId: string;
		auditeName: string;
		teamLead: string;
		statusId: string;
		status: string;
	}

	interface CommentType {
		createdAt: string;
		createdById: string;
		createdByName: string;
		deskripsi: string;
		id: string;
		isBaca: boolean;
	}

	interface NotisiTindaklanjutType {
		id: string;
		rekomendasiId: string;
		auditeId: string;
		auditeName: string;
		rekomendasiDeskripsi: string;
		auditeApproved: string | null;
		comment: CommentType[];
	}

	interface NotisiDetailType {
		temuanId: string;
		tindaklanjut: NotisiTindaklanjutType[];
		temuanJudul: string;
		auditeName: string;
		temuan: any;
	}

	interface TipeTemuan {
		id: string;
		kategoriId: string;
		kode: string;
		nama: string;
		isaktif: string;
		sort: number;
	}

	interface RatlrTabel {
		id: string;
		task: string;
		date: string;
		auditeName: string;
		teamLead: string;
		statusId: string;
		status: string;
	}

	interface PayloadApprovalKka {
		prosedurId: string;
		status: string;
	}

	interface LhaGenerate {
		id: string;
		judul: string;
		start: string;
		end: string;
		noSt: string;
		teamLeadName: string;
	}

	interface FormLha {
		date: any;
		no: string;
		goals: string;
		prelimenary: string;
		criteria: string;
	}

	interface LhaAdd {
		noLha: string;
		judul: string;
		start: string;
		end: string;
		auditeId: string;
		teamLeadName: string;
		statusName: string;
		status: string;
		id: string;
		lhaStatus: string;
	}

	interface LhaList {
		auditId: string;
		auditJudul: string;
		auditStart: string;
		auditEnd: string;
		auditStatus: string;
		auditLhaNo: string;
		auditLhaStatus: string;
		auditTeamLeadName: string;
		auditLhaApprovalStatus: string;
		isApproval: boolean;
		action: any;
	}

	interface AuditExternalList {
		isApprover: boolean;
		dataList: Array<AuditExternalDataList>;
	}

	interface AuditExternalDataList {
		id: string;
		lhaNumber: string;
		reportDate: string;
		title: string;
		statusName: string;
		statusId: string;
		role: string;
		isEditable: boolean;
	}

	interface AuditType {
		no?: string;
		id: string;
		kode: string;
		name: string;
		isaktif: string;
		sort: string;
	}

	interface FindingCategories {
		id: string;
		no: number;
		kode: string;
		nama: string;
		isaktif: string;
	}

	interface FindingsType {
		id: string;
		kode: string;
		nama: string;
		isaktif: number;
		kategoriTemuanNama: string;
		sort: number;
	}

	interface TypeOfActivityType {
		id: string;
		kode: string;
		name: string;
		isaktif: number | string;
		tipe: number | string;
		detailTipe: any;
		sort: number;
	}

	interface FindingRatingType {
		id: string;
		kode: string;
		isaktif: string;
		name: string;
		tipe: number;
		sort: string;
	}

	interface MonitoringRecomendationType {
		role: string;
		findings: any;
	}

	interface TemuanMasalahType {
		id: string;
		scope: string;
		title: string;
		recomendations: any;
	}

	interface RecomendationType {
		[x: string]: ReactNode;
		[x: string]: string;
		id: string;
		description: string;
		lead: string;
		pic: Array<string>;
		evidence: string;
		dueDate: string;
		isOverdue: boolean;
		fileEvidences: Array<FileEvidence>;
		status: string;
		statusName: string;
	}

	interface RiskLevel {
		name: string;
		isaktif: string | number;
		levelResiko: string | number;
	}

	interface FileEvidence {
		fileName: string;
		url: string;
	}

	interface LevelRiskGroupType {
		id: string;
		name: string;
		isaktif: number;
		levelResiko: Array<LevelResikoType>;
	}

	interface LevelResikoGropShowAll {
		id: string;
		name: string;
		isaktif: number | string;
	}

	interface LevelResikoType {
		name: '';
		color: string;
		awal: number;
		akhir: number;
		rentangAudit: number;
	}

	interface ListType {
		pegawaiId: string;
		sort: number;
	}

	interface AccessPermissionType {
		id: string;
		code: string;
		name: string;
	}
	interface AuditPreparationLists {
		id: number;
		no: number;
		judul: string;
		tahun: number;
		start: string;
		end: string;
		teamLeadName: string;
		status: string;
		action: any;
		auditePath: any;
		approvalCompletedAt: string;
		creator: string;
		createdAt: string;
		approvalStatus: string;
	}

	interface FilterForm {
		year: number | string;
		status: string;
		title: string;
	}

	interface AssementListsType {
		color: string;
		nilai: string;
		editedName: string;
		createdAt: string;
		no: number;
		id: string;
		auditeName: string;
		tahun: string;
		auditeId: string;
		level: string;
	}

	interface RiskAssessmentForm {
		id: string;
		tahun: string;
		auditeId: string;
		kriteriaResikoGrupId: string;
		levelResikoGrupId: string;
		nilai: number;
		detail: any;
	}

	interface IDetailAssessmentItem {
		id: string;
		penilaianId: string;
		kriteriaId: string;
		kriteriaName: string;
		nilai: string;
		bobot: string;
		keterangan: string;
		createdAt: string;
		updatedAt: string;
		deletedAt: string | null;
	}

	interface PlanningAssessementType {
		id: string;
		tahun: string;
		auditeId: string;
		kriteriaResikoGrupId: string | null;
		levelResikoGrupId: string;
		nilai: number;
		auditeName: string;
		auditeAuditLast: string;
		auditeAuditNow: string;
		auditeParent: string;
		level: string;
		color: string;
		auditePath: Array<string>;
		detail: IDetailAssessmentItem;
	}

	interface PkatType {
		no?: string;
		id: string;
		tahun: number;
		nama: string;
		status: string;
		createdAt: string;
		pegawaiName: string;
		totalBiaya: number;
		approvalCompletedAt: null;
		statusName: 'MENUNGGU PERSETUJUAN';
		allowEdit: boolean;
	}

	interface ReviewAuditPreparation {
		key: React.Key;
		id: number;
		no: number;
		noSt: string;
		judul: string;
		start: string;
		end: string;
		statusName: string;
		action: any;
		approvalStatus: string;
		approvalCompletedAt: string;
		auditePath?: any;
		teamLeadName?: any;
		status?: any;
	}
	interface Role {
		key: React.Key;
		id: string;
		name: string;
		code: string;
	}
	interface History {
		id: string;
		type: string;
		date: string;
		time: string;
		name: string;
		category: string;
		message: string;
		penyetuju?: string;
		pegawai?: string;
		pegawaiPp: string;
	}

	interface Approver {
		statusName: string;
		date: string;
		time: string;
		penyetuju: string;
		position: string;
	}

	interface Pic {
		picId: string;
	}

	interface Recommendation {
		description: string;
		pics: Pic[];
		start: string;
		end: string;
	}

	interface Finding {
		title: string;
		description: string;
		rating: string;
		category: string;
		riskType: string;
		recommendations: Recommendation[];
	}

	interface Audit {
		title: string;
		reportNumber: string;
		typeId: string;
		reportDate: string;
		activityTypeId: string;
		findings: Finding[];
	}

	interface AuditValues {
		id?: string;
		period: string;
		audit: Audit[];
	}

	interface Employee {
		id: string;
		pegawaiId: string;
		sort: number;
	}

	interface Recommendations {
		id: string;
		deskripsi: string;
		auditeId: string;
		auditeName: string;
	}

	interface FindingAndRecommendation {
		id: string;
		judul: string;
		kategoriResikoNama: string;
		tipeResikoNama: string;
		ratingResikoName: string;
		rekomendasi: Recommendations[];
	}

	interface Audite {
		auditeId: string;
		auditeName: string;
		auditPlan: InitValuesSpecialAudite[];
	}
	interface AuditPlan {
		tahun: string;
		nama: string;
		status: string;
		audit: Audite[];
	}
	interface MonitoringRecomendationResponse {
		success: boolean;
		code: number;
		errors: any;
		data: MonitoringRecomendationResponseData;
		page: Page;
		links: Links;
	}
	interface MonitoringRecomendationResponseData {
		role: string;
		findings: FindingRec[];
	}
	interface FindingRec {
		id: string;
		scope: string;
		title: string;
		recommendations: MonitoringRecommendation[] | null;
	}
	interface MonitoringRecommendation {
		id: string;
		tindakLanjutId: string;
		description: string;
		lead: any;
		pics: string[];
		evidence?: string;
		dueDate: string;
		isOverdue: boolean;
		fileEvidences: any[];
		status: string;
		statusApproval?: string;
		statusName: string;
		isEditable: boolean;
	}
	interface Page {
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
		prev: any;
		next: string;
		last: string;
	}

	interface ProductVariant {
		varian_id: string;
		varian_name?: string;
		product_varian_price: number;
		product_varian_qty_booth: number;
	}

	interface Product {
		product_id?: string;
		product_code: string;
		product_name: string;
		product_category_id: string;
		product_desc: string;
		product_photo?: string;
		varians: ProductVariant[];
		category?: {
			category_id: string;
			category_name: string;
		};
	}

	interface Category {
		category_id: string;
		category_name: string;
	}

	interface Varian {
		varian_id: string;
		varian_name: string;
		varian_code?: string;
	}
}
