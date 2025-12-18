import { IPKATRequestForm } from './_model';

const ID_UNIT = 'idUnit';
const NEW_PKAT = 'newPKAT';

export const getIdUnitLocalStorage = (): string | null =>
	localStorage.getItem(ID_UNIT) ?? null;

export const getNewPKATLocalStorage = (): string | null =>
	localStorage.getItem(NEW_PKAT) ?? null;

export const setIdUnitLocalStorage = (
	auditPlan: PlanningAssessementType
): void => localStorage.setItem(ID_UNIT, JSON.stringify(auditPlan));

export const setNewPKATLocalStorage = (newPKAT: IPKATRequestForm): void =>
	localStorage.setItem(NEW_PKAT, JSON.stringify(newPKAT));

export const removeIdUnitLocalStorage = () => localStorage.removeItem(ID_UNIT);
export const removeNewPKATLocalStorage = () =>
	localStorage.removeItem(NEW_PKAT);

export const getInitialValueNewPKAT = (
	auditPlan: PlanningAssessementType[]
): IPKATRequestForm => {
	return {
		tahun: new Date().getFullYear(),
		nama: '',
		status: 0,
		audit: auditPlan.map((item) => {
			return {
				auditeId: item.auditeId,
				auditeName: item.auditeName,
				auditPlan: [
					{
						jenisKegiatanId: '',
						tipeId: '',
						start: '',
						duration: 0,
						end: '',
						judul: '',
						lingkup: '',
						keterangan: '',
						auditeId: item.auditeId,
						auditor: [
							{
								pegawaiId: '',
								sort: 0,
							},
							{
								pegawaiId: '',
								sort: 1,
							},
						],
						budget: [
							{
								rincian: '',
								keterangan: '',
								biaya: '',
							},
						],
						totalBudget: 0,
						auditTypes: [],
					},
				],
			};
		}),
	};
};
