import { useState } from 'react';
import api from '../services/api';

const INITIAL_FORM = { nama: '', email: '', subjek: '', pesan: '' };

export default function Kontak() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    const payload = {
      nama_pengirim: form.nama.trim(),
      email_atau_wa: form.email.trim(),
      subjek: form.subjek.trim(),
      isi_pesan: form.pesan.trim(),
    };

    try {
      await api.post('/pesan/', payload);
      setStatus({
        type: 'success',
        message: 'Terima kasih! Pesan atau aspirasi Anda telah berhasil dikirim ke pengurus PRM Mojosongo Utara.',
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      console.error('Gagal mengirim pesan:', err);
      const detail = err.response?.data;
      const pesanDetail =
        typeof detail === 'object' && detail !== null
          ? Object.entries(detail)
              .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`)
              .join(' | ')
          : '';
      setStatus({
        type: 'error',
        message: pesanDetail
          ? `Maaf, terjadi kendala saat mengirim pesan (${pesanDetail}).`
          : 'Maaf, terjadi kendala saat mengirim pesan. Pastikan semua kolom terisi dengan benar.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-emerald-950 mb-2">Kontak & Aspirasi Masyarakat</h1>
      <p className="text-slate-600 mb-8">
        Sampaikan pertanyaan, saran program, atau informasi kegiatan warga kepada Pimpinan Ranting Muhammadiyah Mojosongo Utara.
      </p>

      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
        {status.message && (
          <div
            className={`p-4 rounded-lg mb-6 text-sm font-medium ${
              status.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            {status.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Nama Lengkap</label>
              <input
                type="text"
                required
                value={form.nama}
                onChange={(e) => setForm({ ...form, nama: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                placeholder="Masukkan nama Anda"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Email / No. Kontak</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                placeholder="nama@email.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Subjek / Perihal</label>
            <input
              type="text"
              required
              value={form.subjek}
              onChange={(e) => setForm({ ...form, subjek: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
              placeholder="Contoh: Usulan Kajian Rutin / Layanan Sosial"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Isi Pesan / Aspirasi</label>
            <textarea
              rows="5"
              required
              value={form.pesan}
              onChange={(e) => setForm({ ...form, pesan: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
              placeholder="Tuliskan pesan Anda secara lengkap..."
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="bg-emerald-800 hover:bg-emerald-700 disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            {submitting ? 'Mengirim...' : 'Kirim Pesan Sekarang'}
          </button>
        </form>
      </div>
    </div>
  );
}