import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import parse from "html-react-parser";

const DetailSurat = () => {
  const { id } = useParams();
  const [surat, setSurat] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getDataFromAPI = async (idSurat) => {
      try {
        const res = await fetch(`https://equran.id/api/v2/surat/${idSurat}`);
        const data = await res.json();
        setSurat(data.data);
      } catch (error) {
        console.error("Error fetching surat detail:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      getDataFromAPI(id);
    }
  }, [id]);

  if (loading) return <p className="p-4">Loading...</p>;
  if (!surat) return <p className="p-4">Data surat tidak ditemukan.</p>;

  return (
    <div className="vh-100 overflow-auto p-4">
      <h2>{surat.namaLatin} ({surat.nama})</h2>
      <p>Deskripsi: {surat.deskripsi ? parse(surat.deskripsi) : "-"}</p>
      <ul className="list-group">
        {surat.ayat.map((ayat) => (
          <li key={ayat.nomorAyat} className="list-group-item d-flex justify-content-between align-items-center arabic-text">
            {ayat.teksArab}
            <span className="badge text-bg-primary rounded-pill">{ayat.nomorAyat}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DetailSurat;
