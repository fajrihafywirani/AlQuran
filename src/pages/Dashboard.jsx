import React from "react";

const Dashboard = () => {
  return (
    <div className="container py-4">
      <h1>Selamat Datang di My Qur'an</h1>
      <p className="lead">
        Aplikasi ini menggunakan REST API publik untuk menampilkan daftar surat dan isi ayat Al-Qur'an.
      </p>
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title">Panduan Penggunaan</h5>
          <ul>
            <li>Pilih surat di sidebar untuk melihat ayat.</li>
            <li>Daftar surat diambil dari API <code>https://equran.id/api/v2/surat</code>.</li>
            <li>Ayat ditampilkan dalam teks Arab dengan layout kanan-ke-kiri.</li>
          </ul>
          <p className="text-muted mb-0">Jalankan <code>npm run dev</code> untuk melihat aplikasi secara lokal.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
