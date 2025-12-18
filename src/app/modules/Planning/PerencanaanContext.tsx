import {
	createContext,
	Dispatch,
	SetStateAction,
	useState,
	FC,
	useContext,
} from 'react';
import { WithChildren } from '../../../_metronic/helpers';

type IPerencanaanContext = {
	unitAudite: any;
	setUnitAudite: Dispatch<SetStateAction<any>>;
	auditPlan: PlanningAssessementType[];
	setAuditPlan: Dispatch<SetStateAction<PlanningAssessementType[]>>;
};

const initialPerencanaanState = {
	unitAudite: null,
	setUnitAudite: () => {},
	auditPlan: [],
	setAuditPlan: () => {},
};

export const PerencanaanContext = createContext<IPerencanaanContext>(
	initialPerencanaanState
);

export const usePerencanaan = () => useContext(PerencanaanContext);

export const PerencanaanProvider: FC<WithChildren> = ({ children }) => {
	const [unitAudite, setUnitAudite] = useState<any>(null);
	const [auditPlan, setAuditPlan] = useState<PlanningAssessementType[]>([]);
	const providerValue = {
		unitAudite,
		setUnitAudite,
		auditPlan,
		setAuditPlan,
	};
	return (
		<PerencanaanContext.Provider value={providerValue}>
			{children}
		</PerencanaanContext.Provider>
	);
};
