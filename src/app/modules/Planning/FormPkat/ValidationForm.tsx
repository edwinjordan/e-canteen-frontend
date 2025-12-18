import * as Yup from 'yup';
export const ValidationForm = Yup.object({
  nama: Yup.string().required('Plan Name is Required'),
  tahun: Yup.string().required('Tahun is Required'),
  status: Yup.string().required('Status is Required'),
  audit: Yup.array().when('status', {
    is: '0.1',
    then: Yup.array().of(
      Yup.object({
        auditPlan: Yup.array().of(
          Yup.object({
            judul: Yup.string().required('Audit Plan Name is Required!'),
            start: Yup.string().required('Start is Required!'),
            end: Yup.string().required('End is Required!'),
            duration: Yup.number().positive().min(1, 'Duration is Required!').required('Required'),
            // jenisKegiatanId: Yup.string()
            // 	.min(1, 'required')
            // 	.required('Jenis Kegiatan is Required!'),
            tipeId: Yup.string().min(1).required('Audit Types is Required!'),
            lingkup: Yup.string().required('Inscpection Scope is Required!'),
            auditor: Yup.array().of(
              Yup.object({
                pegawaiId: Yup.string().required('Employee is Required'),
                sort: Yup.number().required(),
              })
            ),
            budget: Yup.array().of(
              Yup.object({
                rincian: Yup.string().required('Details is Required'),
                keterangan: Yup.string().required('Information is Required'),
                biaya: Yup.number().positive().min(1).required('Expense is Required'),
              })
            ),
          })
        ),
      })
    ),
  }),
});

export const ValidationEditForm = Yup.object({
  nama: Yup.string().required('Plan Name is Required'),
  tahun: Yup.string().required('Tahun is Required'),
  status: Yup.string().required('Status is Required'),
  audit: Yup.array().when('status', {
    is: '0.1',
    then: Yup.array().of(
      Yup.object({
        auditPlan: Yup.array().of(
          Yup.object({
            judul: Yup.string().required('Audit Plan Name is Required!'),
            start: Yup.string().required('Start is Required!'),
            end: Yup.string().required('End is Required!'),
            duration: Yup.number().positive().min(1).required('Required'),
            // jenisKegiatanId: Yup.string()
            // 	.min(1)
            // 	.required('Jenis Kegiatan is Required!'),
            tipeId: Yup.string().min(1).required('Audit Types is Required!'),
            lingkup: Yup.string().required('Inscpection Scope is Required!'),
            auditor: Yup.array().of(
              Yup.object({
                pegawaiId: Yup.string().required('Pegawai is Required'),
                sort: Yup.number().required(),
              })
            ),
            budget: Yup.array().of(
              Yup.object({
                rincian: Yup.string().required('Rincian is Required'),
                keterangan: Yup.string().required('Keterangan is Required'),
                biaya: Yup.number().positive().min(1).required('Biaya is Required'),
              })
            ),
          })
        ),
      })
    ),
  }),
});

export const addTabPane = {
  jenisKegiatanId: '',
  tipeId: '',
  start: new Date(),
  duration: 0,
  end: new Date(),
  judul: '',
  lingkup: '',
  keterangan: '',
  auditor: [
    {
      pegawaiId: '',
      sort: 0,
    },
    {
      pegawaiId: '',
      sort: 1,
    },
    // {
    // 	pegawaiId: '',
    // 	sort: 2,
    // },
    // {
    // 	pegawaiId: '',
    // 	sort: 3,
    // },
  ],
  budget: [
    {
      rincian: '',
      keterangan: '',
      biaya: 0,
    },
    // {
    // 	rincian: '',
    // 	keterangan: '',
    // 	biaya: 0,
    // },
    // {
    // 	rincian: '',
    // 	keterangan: '',
    // 	biaya: 0,
    // },
  ],
};

export const initValue = {
  tahun: 0,
  nama: '',
  status: '',
  audit: [
    {
      audite_id: '',
      judul: '',
      start: '',
      end: '',
      duration: '',
      jenis_kegiatan_id: '',
      tipe_id: '',
      lingkup: '',
      keterangan: '',
      auditor: [
        {
          pegawaiId: '',
          auditorSort: 0,
        },
        {
          pegawaiId: '',
          auditorSort: 1,
        },
        // {
        // 	pegawaiId: '',
        // 	auditorSort: 2,
        // },
        // {
        // 	pegawaiId: '',
        // 	auditorSort: 3,
        // },
      ],
      budget: [
        {
          rincian: '',
          keterangan: '',
          biaya: '',
        },
      ],
    },
  ],
};
