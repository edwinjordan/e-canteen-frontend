import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const kkaApi = (() => {
  const BASE_URL = getBaseUrl();

  const getAllDataKka = async (page: number, item: number, search: string) => {
    const response = await axios({
      method: 'GET',
      url: `${BASE_URL}/audit-real/?action=kka&page=${page}&item=${item}&judul=${search}`,
      headers: headersDefault,
    });
    return response.data;
  };

  const getApproverList = async (id: string) => {
    const response = await axios({
      method: 'GET',
      url: `${BASE_URL}/audit-real-penyetuju/${id}/penyetuju`,
      headers: headersDefault,
    });
    return response.data;
  };

  const getKka = async (id: string) => {
    const response = await axios({
      method: 'GET',
      url: `${BASE_URL}/audit-real/${id}/program?action=kka`,
      headers: headersDefault,
    });
    return response.data;
  };

  const getTemuan = async (procedureId: string) => {
    const response = await axios({
      method: 'GET',
      url: `${BASE_URL}/audit-real-prosedur/${procedureId}/temuan`,
      headers: headersDefault,
    });
    return response.data;
  };

  const getTemuanPaging = async (procedureId: string) => {
    const response = await axios({
      method: 'GET',
      url: `${BASE_URL}/audit-real-prosedur/${procedureId}`,
      headers: headersDefault,
    });
    return response.data;
  };

  const getAttachment = async (procedureId: string) => {
    const response = await axios({
      method: 'GET',
      url: `${BASE_URL}/audit-real-prosedur/${procedureId}/doc`,
      headers: headersDefault,
    });
    return response.data;
  };

  const getHistoryKka = async (id: string) => {
    const response = await axios({
      method: 'GET',
      url: `${BASE_URL}/audit-real-kka/${id}/riwayat`,
      headers: headersDefault,
    });
    return response.data;
  };

  const getRatingTemuan = async () => {
    const response = await axios({
      method: 'GET',
      url: `${BASE_URL}/rating-temuan?no-paging=1`,
      headers: headersDefault,
    });
    return response.data;
  };
  const getRatingTemuanCombo = async () => {
    const response = await axios({
      method: 'GET',
      url: `${BASE_URL}/rating-temuan/combobox`,
      headers: headersDefault,
    });
    return response.data;
  };

  const getTipetemuan = async () => {
    const response = await axios({
      method: 'GET',
      url: `${BASE_URL}/tipe-temuan?no-paging=1`,
      headers: headersDefault,
    });
    return response.data;
  };
  const getTipetemuanCombo = async () => {
    const response = await axios({
      method: 'GET',
      url: `${BASE_URL}/tipe-temuan/combobox`,
      headers: headersDefault,
    });
    return response.data;
  };

  const getKategoritemuan = async () => {
    const response = await axios({
      method: 'GET',
      url: `${BASE_URL}/kategori-temuan?no-paging=1`,
      headers: headersDefault,
    });
    return response.data;
  };
  const getKategoritemuanCombo = async () => {
    const response = await axios({
      method: 'GET',
      url: `${BASE_URL}/kategori-temuan/combobox`,
      headers: headersDefault,
    });
    return response.data;
  };

  return {
    getAllDataKka,
    getKka,
    getApproverList,
    getTemuan,
    getAttachment,
    getRatingTemuanCombo,
    getTipetemuanCombo,
    getKategoritemuanCombo,
    getTemuanPaging,
    getRatingTemuan,
    getTipetemuan,
    getKategoritemuan,
    getHistoryKka,
  };
})();

export default kkaApi;
