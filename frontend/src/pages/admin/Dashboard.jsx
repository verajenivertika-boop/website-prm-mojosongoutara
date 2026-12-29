
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('berita');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');

  const menus = [
    { id: 'berita', label: 'Berita', endpoint: 'berita/' },
    { id: 'pengurus', label: 'Pengurus', endpoint: 'pengurus/' },
    { id: 'layanan', label: 'Program', endpoint: 'layanan/' },
    { id: 'agenda', label: 'Agenda', endpoint: 'agenda/' },
    { id: 'pesan', label: 'Pesan Masuk', endpoint: 'pesan/' },
  ];

  const currentMenu = menus.find((item) => item.id === activeTab);

  const fields = {
    berita: ['judul', 'slug', 'ringkasan', 'konten'],
    pengurus: ['nama', 'jabatan', 'bidang'],
    layanan: ['nama', 'deskripsi', 'jadwal', 'lokasi'],
    agenda: ['judul', 'deskripsi', 'tanggal_mulai', 'tanggal_selesai', 'lokasi'],
  };

  const loadData = async () => {
    setLoading(true);
    setMessage('');

    try {
      const response = await api.get(currentMenu.endpoint);
      const result = response.data;
      setData(Array.isArray(result) ? result : result.results || []);
    } catch (error) {
      setData([]);
      setMessage('Gagal mengambil data. Periksa akses admin atau koneksi API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem('access_token')) {
      navigate('/admin/login');
      return;
    }

    if (activeTab !== 'pesan') {
      loadData();
    } else {
      loadData();
    }
  }, [activeTab]);

  const resetForm = () => {
    setForm({});
    setEditing(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editing) {
        const identifier =
          activeTab === 'berita' ? editing.slug : editing.id;

        await api.put(
          `${currentMenu.endpoint}${identifier}/`,
          form
        );
        setMessage('Data berhasil diperbarui.');
      } else {
        await api.post(currentMenu.endpoint, form);
        setMessage('Data berhasil ditambahkan.');
      }

      resetForm();
      loadData();
    } catch (error) {
      setMessage(
        'Gagal menyimpan data. Periksa isian dan izin akun admin.'
      );
    }
  };

  const handleEdit = (item) => {
    setEditing(item);
    const values = {};
    fields[activeTab].forEach((field) => {
      values[field] = item[field] ?? '';
    });
    setForm(values);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (item) => {
    if (!window.confirm('Yakin ingin menghapus data ini?')) return;

    try {
      const identifier =
        activeTab === 'berita' ? item.slug : item.id;

      await api.delete(`${currentMenu.endpoint}${identifier}/`);
      setMessage('Data berhasil dihapus.');
      loadData();
    } catch (error) {
      setMessage('Gagal menghapus data. Periksa izin akun admin.');
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate('/admin/login');
  };

  const getTitle = (item) =>
    item.judul || item.nama || item.nama_pengirim || 'Tanpa judul';

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-emerald-900 px-6 py-5 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Dashboard Admin</h1>
            <p className="text-sm text-emerald-100">
              Website PRM Mojosongo Utara
            </p>
          </div>
          <button
            onClick={logout}
            className="rounded-lg bg-white px-4 py-2 font-semibold text-red-700 hover:bg-red-50"
          >
            Keluar
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <h2 className="mb-5 text-xl font-bold text-slate-800">
          Menu Pengelolaan
        </h2>

        <div className="mb-8 flex flex-wrap gap-3">
          {menus.map((menu) => (
            <button
              key={menu.id}
              onClick={() => {
                resetForm();
                setActiveTab(menu.id);
              }}
              className={`rounded-lg px-5 py-3 font-medium ${
                activeTab === menu.id
                  ? 'bg-emerald-700 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-emerald-50'
              }`}
            >
              {menu.label}
            </button>
          ))}
        </div>

        {message && (
          <div className="mb-5 rounded-lg bg-emerald-50 p-4 text-emerald-800">
            {message}
          </div>
        )}

        {activeTab !== 'pesan' && (
          <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-bold text-slate-800">
              {editing ? 'Edit Data' : `Tambah ${currentMenu.label}`}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {fields[activeTab].map((field) => (
                <div key={field}>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    {field.replaceAll('_', ' ').toUpperCase()}
                  </label>

                  {field === 'konten' || field === 'ringkasan' || field === 'deskripsi' ? (
                    <textarea
                      required
                      rows={4}
                      value={form[field] || ''}
                      onChange={(e) =>
                        setForm({ ...form, [field]: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-emerald-600"
                    />
                  ) : (
                    <input
                      required
                      type={
                        field.includes('tanggal')
                          ? 'datetime-local'
                          : 'text'
                      }
                      value={form[field] || ''}
                      onChange={(e) =>
                        setForm({ ...form, [field]: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-emerald-600"
                    />
                  )}
                </div>
              ))}

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800"
                >
                  {editing ? 'Simpan Perubahan' : 'Tambah Data'}
                </button>

                {editing && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-lg border border-slate-300 px-5 py-3"
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </section>
        )}

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800">
              Daftar {currentMenu.label}
            </h2>
            <button
              onClick={loadData}
              className="rounded-lg border border-emerald-700 px-4 py-2 text-emerald-700 hover:bg-emerald-50"
            >
              Muat Ulang
            </button>
          </div>

          {loading ? (
            <p className="py-8 text-center text-slate-500">
              Memuat data...
            </p>
          ) : data.length === 0 ? (
            <p className="py-8 text-center text-slate-500">
              Belum ada data yang dapat ditampilkan.
            </p>
          ) : (
            <div className="space-y-3">
              {data.map((item) => (
                <div
                  key={item.id || item.slug}
                  className="flex flex-col justify-between gap-4 rounded-lg border border-slate-200 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-semibold text-slate-800">
                      {getTitle(item)}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {item.jabatan || item.tanggal_mulai || item.ringkasan || item.subjek || ''}
                    </p>
                  </div>

                  {activeTab !== 'pesan' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="rounded-lg bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-800"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item)}
                        className="rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-red-700"
                      >
                        Hapus
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
