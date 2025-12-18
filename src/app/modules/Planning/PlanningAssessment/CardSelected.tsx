import React from 'react';
import { Link } from 'react-router-dom';
import { usePerencanaan } from '../PerencanaanContext';
import { removeIdUnitLocalStorage, removeNewPKATLocalStorage, setIdUnitLocalStorage, getNewPKATLocalStorage, setNewPKATLocalStorage } from './_helper';
import { IPKATRequestForm } from './_model';

interface Props {
  handleCheckSameAudit: () => void;
  loadingCheck: boolean;
}

const CardSelected: React.FC<Props> = ({ handleCheckSameAudit, loadingCheck }) => {
  const { auditPlan, setAuditPlan } = usePerencanaan();

  const tempAuditPlanLocalStorage = JSON.parse(localStorage.getItem('idUnit') ?? '[]');

  const removeSelected = (item: PlanningAssessementType) => {
    setAuditPlan((prev: PlanningAssessementType[]) => {
      const temp = tempAuditPlanLocalStorage.filter((val: any) => val.id !== item.id);

      const tempNewPKATLocalStorage = getNewPKATLocalStorage();

      if (tempNewPKATLocalStorage !== null && tempNewPKATLocalStorage !== '[]' && tempNewPKATLocalStorage !== '{}') {
        const tempNewPKATParsed: IPKATRequestForm = JSON.parse(tempNewPKATLocalStorage);
        const tempAuditeFiltered = tempNewPKATParsed.audit.filter((val) => val.auditeId !== item.auditeId);

        setNewPKATLocalStorage({
          ...tempNewPKATParsed,
          audit: tempAuditeFiltered,
        });
      }

      setIdUnitLocalStorage(temp);
      return prev.filter((val: any) => val.id !== item.id);
    });
  };

  const handleRemoveAllAuditPlan = () => {
    setAuditPlan([]);
    removeIdUnitLocalStorage();
    removeNewPKATLocalStorage();
  };

  return (
    <div
      className={`card shadow-sm h-300px sticky-bottom bg-white
			${auditPlan?.length > 0 ? '' : ' d-none'}`}
      style={{ bottom: '0px', zIndex: 104 }}
    >
      <div className="card-header d-flex align-items-center">
        <h4>Selected Auditee</h4>
        <button className="btn fs-underline" type="button" onClick={handleRemoveAllAuditPlan}>
          Remove All
        </button>
      </div>
      <div className="card-body max-h-200px overflow-auto">
        <table className="table table-row-bordered w-100">
          <tbody>
            {auditPlan.map((item: any) => (
              <tr key={item.auditeId}>
                <td className="ps-3">
                  <div className="d-flex flex-column">
                    <span className="text-muted fs-8">{item.auditePath?.map((itemPath: string, itemPathIndex: number) => itemPath && <label key={itemPathIndex}>{`${itemPath} >`}</label>)}</span>
                    <span className="fw-semibold">{item.auditeName}</span>
                  </div>
                </td>
                <td className="w-100px" style={{ color: item.color }}>
                  <div className="fw-bold d-flex flex-column">
                    <span className="d-flex justify-content-center">{item.nilai}</span>
                    <span className="d-flex justify-content-center">{item.level}</span>
                  </div>
                </td>
                <td className="w-10px text-center p-3 w-50px cursor-pointer" onClick={() => removeSelected(item)}>
                  <i className="fi fi-rs-trash fs-6 text-danger" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card-footer d-flex justify-content-end">
        <button className="btn btn-sm btn-outline btn-outline-danger me-3" onClick={() => setAuditPlan([])}>
          Cancel
        </button>
        <button className="btn btn-sm btn-primary" onClick={handleCheckSameAudit} disabled={loadingCheck? true : false}>
          {loadingCheck ? (
            <span className="indicator-progress" style={{ display: 'block' }}>
              Please wait...
              <span className="spinner-border spinner-border-sm align-middle ms-2"></span>
            </span>
          ) : (
            <>
              {' '}
              <i className="fi fi-rs-plus fs-6 pe-4" />
              Add New Audit Plan
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default CardSelected;
