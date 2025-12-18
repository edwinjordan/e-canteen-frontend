import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import kkaApi from '../../../Helper/services/api/kkaApi';
import LoaderFormDetail from '../../../Helper/LoaderComponents/LoaderFormDetail';
import View from './View';
import { getBaseUrl, headersDefault } from '../../../Helper/services/utils';
import axios from 'axios';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import './index.scss';

const DetailKkaPage = () => {
  const [initialValues, setInitialValues] = useState({});
  const [action, setAction] = useState<string>('submit');
  const [disableSubmit, setDisableSubmit] = useState<boolean>(true);
  const [disableSave, setDisableSave] = useState<boolean>(true);
  const [totalProcedures, setTotalProcedures] = useState<number>(0);
  const [approvalStatus, setApprovalStatus] = useState<string | null>(null);
  const [modalId, setModalId] = useState<number>(0);
  const [rejectedList, setRejectedList] = useState<number[]>([]);
  const [approvalList, setApprovalList] = useState<number[]>([]);
  const [message, setMessage] = useState<{ id: number; message: string }[]>([]);
  const [pegawaiId, setPegawaiId] = useState<{ id: number; pegawaiId: string }[]>([]);
  const [pegawaiApprove, setPegawaiApprove] = useState<{ id: number; pegawaiId: string }[]>([]);
  const [messageList, setMessageList] = useState<any>([]);
  const [approvalValues, setApprovalValues] = useState({});

  const { id: idAuditReal } = useParams();
  const navigateTo = useNavigate();

  const {
    data: kka,
    isLoading: kkaLoading,
    refetch: refetchKKa,
  } = useQuery(['kka', idAuditReal], () => kkaApi.getKka(idAuditReal ? idAuditReal : ''), {
    refetchOnWindowFocus: false,
    onSuccess: (response) => {
      setTotalProcedures(0);
      if (response.success) {
        response.data?.proses?.forEach((process: any) => {
          process?.resiko.forEach((risk: any) => {
            risk?.control.forEach((control: any) => {
              control?.prosedur.forEach((procedure: any) => {
                setTotalProcedures((currentTotal: number) => currentTotal + 1);
                if (response.data?.isLeader || response.data?.isApproval) {
                  setInitialValues((currentValues: any) => {
                    currentValues[`approval-${procedure.id}-${process.pegawaiId}`] = procedure.approvalStatus;
                    return currentValues;
                  });
                } else {
                  setInitialValues((currentValues: any) => {
                    currentValues[`status-${procedure.id}`] = procedure.status;
                    return currentValues;
                  });
                }
              });
            });
          });
        });

        setApprovalStatus(response.data?.approvalStatusName || null);
      }
    },
    onError: (error: Error) => {
      alert(error.message);
    },
  });

  const {
    data: approverData,
    isLoading: approverDataLoading,
    refetch: approverDataRefetch,
  } = useQuery(['approverData'], () => kkaApi.getApproverList(idAuditReal ? idAuditReal : ''), {
    refetchOnWindowFocus: false,
    enabled: !!idAuditReal,
    onSuccess: (response) => { },
    onError: (err) => {
      alertAfterAction('Cant Get Approver List', 'Somethings get wrong!', false);
    },
  });

  const {
    data: historiesData,
    isLoading: historiesDataLoading,
    refetch: historiesDataRefetch,
  } = useQuery(['historiesData'], () => kkaApi.getHistoryKka(idAuditReal ? idAuditReal : ''), {
    refetchOnWindowFocus: false,
    enabled: !!idAuditReal,
    onSuccess: (response) => { },
    onError: (err) => {
      alertAfterAction('Cant Get History', 'Somethings get wrong!', false);
    },
  });

  const idMessageEmpty = message.filter((msg) => msg.message === '').map((msg) => msg.id);

  const renderFormik = (values: any) => {
    if (kka?.data?.approvalKkaStatusName !== 'Submitted' || kka?.data?.isLeader || kka?.data?.isApproval) {
      // const totalFields = Object.keys(values).length;
      if (kka?.data?.approvalKkaStatusName !== 'Submitted') {
        setDisableSubmit(false);
      }
      if (approvalList.length === totalProcedures) {
        setDisableSubmit(false);
      }
      if (rejectedList.length > 0 && idMessageEmpty.length < 1) {
        setDisableSave(false);
        if (kka?.data?.isLeader || kka?.data?.isApproval) {
          setDisableSubmit(true);
        }
      } else {
        setDisableSave(true);
      }
    }
  };

  const buttonModalReff = useRef<HTMLButtonElement>(null);

  const handleReject = (isRejected: string, id: number, idPegawai: string) => {
    setApprovalValues((prevState) => ({
      ...prevState,
      [`${id}-${idPegawai}`]: isRejected,
    }));

    if (isRejected === '2' && buttonModalReff.current) {
      buttonModalReff.current.click();
      setRejectedList((prevData) => [...prevData, id]);
      setMessage([...message, { id, message: '' }]);
      setApprovalList((prevData) => prevData.filter((approveId) => approveId !== id));
      setModalId(id);
      setPegawaiId([...pegawaiId, { id, pegawaiId: idPegawai }]);
      setPegawaiApprove((prevData) => prevData.filter((pegawai) => pegawai.id !== id));
    } else if (isRejected === '1') {
      setRejectedList((prevData) => prevData.filter((rejectedId) => rejectedId !== id));
      setApprovalList((prevData) => [...prevData, id]);
      setPegawaiApprove([...pegawaiApprove, { id, pegawaiId: idPegawai }]);
      setMessage(message.filter((msg) => msg.id !== id));
    } else {
      setMessage(message.filter((msg) => msg.id !== id));
      setRejectedList(rejectedList.filter((reject) => reject !== id));
      setApprovalList(approvalList.filter((approve) => approve !== id));
    }
  };

  const handleMessage = (id: number, message: string) => {
    setMessage((prevData) => {
      const existingIndex = prevData.findIndex((item) => item.id === id);
      if (existingIndex !== -1) {
        const newData = [...prevData];
        newData[existingIndex].message = message;
        return newData;
      } else {
        return [...prevData, { id, message }];
      }
    });
  };

  const showMessage = message.find((item) => item.id === modalId);

  const submitHandler = async (values: any) => {
    if (kka?.data?.isApproval) {
      // const newPayload = { data: [] } as any;
      // Object.entries(values).forEach(([key, value]) => {
      //   if (value) {
      //     newPayload.data.push({
      //       pegawaiId: key.split('-')[2],
      //       prosedurId: key.split('-')[1],
      //       status: values,
      //     });
      //   }
      // });

      let dataPayload;
      if (rejectedList.length < 1) {
        const mergedData = approvalList.map((approve) => {
          return { prosedurId: approve, status: '1' };
        });

        const addPegawaiId = mergedData.map((data) => {
          const matchingPegawai = pegawaiApprove.find((pegawai) => pegawai.id === data.prosedurId);
          if (matchingPegawai) {
            return { ...data, pegawaiId: matchingPegawai.pegawaiId };
          }
          return data;
        });

        dataPayload = { data: addPegawaiId };
      } else {
        const mergedData = message.map((msg) => {
          return { prosedurId: msg.id, message: msg.message, status: '2' };
        });

        const addPegawaiId = mergedData.map((data) => {
          const matchingPegawai = pegawaiId.find((pegawai) => pegawai.id === data.prosedurId);
          if (matchingPegawai) {
            return { ...data, pegawaiId: matchingPegawai.pegawaiId };
          }
          return data;
        });

        dataPayload = { data: addPegawaiId };
      }

      await axios({
        method: disableSubmit ? 'POST' : 'POST',
        url: disableSubmit ? `${getBaseUrl()}/audit-real/${idAuditReal}/approval-kka/reject` : `${getBaseUrl()}/audit-real/${idAuditReal}/approval-kka/approve`,
        headers: headersDefault,
        data: dataPayload,
      }).then((res) => {
        if (res?.data?.success) {
          navigateTo(-1);
        }
        alertAfterAction('Approval Audit Paper', res?.data?.message, res?.data?.success);
      });
    } else {
      const dataPayload = { data: [] } as any;
      Object.entries(values).forEach(([key, value]) => {
        if (value) {
          dataPayload.data.push({
            prosedurId: key.split('-')[1],
            status: value,
          });
        }
      });
      dataPayload.action = action;

      await axios({
        method: 'POST',
        url: `${getBaseUrl()}/audit-real/${idAuditReal}/kka`,
        headers: headersDefault,
        data: dataPayload,
      }).then((res) => {
        if (res?.data?.success) {
          navigateTo(-1);
        }
        setDisableSubmit(true);
        alertAfterAction('Audit Paper', 'Successfully Submit Data!', true);
        setApprovalStatus('Submitted');
      });
    }
  };

  if (kkaLoading) return <LoaderFormDetail menuName="Form Pemeriksaan" />;

  return (
    <View
      kka={kka?.data}
      initialValues={initialValues}
      setAction={setAction}
      submitHandler={submitHandler}
      renderFormik={renderFormik}
      disableSubmit={disableSubmit}
      disableSave={disableSave}
      approvalStatus={approvalStatus}
      approvalKKAStatus={kka?.data?.approvalKkaStatus}
      approvalKKAStatusName={kka?.data?.approvalKkaStatusName}
      historiesData={historiesData}
      historiesDataLoading={historiesDataLoading}
      approverData={approverData}
      approverDataLoading={approverDataLoading}
      buttonModalReff={buttonModalReff}
      rejectedList={rejectedList}
      approvalValues={approvalValues}
      setModalId={setModalId}
      modalId={modalId}
      handleReject={handleReject}
      handleMessage={handleMessage}
      showMessage={showMessage}
      idMessageEmpty={idMessageEmpty}
      messageList={messageList}
      setMessageList={setMessageList}
    />
  );
};

export default DetailKkaPage;
