import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [surat, setSurat] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getDataFromAPI = async () => {
      try {
        const res = await fetch("https://equran.id/api/v2/surat");
        const data = await res.json();
        setSurat(data.data || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    getDataFromAPI();
  }, []);

  return (
    <div className="sidebar bg-dark text-white vh-100 p-3 overflow-auto">
      <h5 className="text-center">Qur'an Web</h5>
      <ul className="nav flex-column">
        <li className="nav-item">
          <Link to="/" className="nav-link text-white">
            <i className="bi bi-house-door"></i> Dashboard
          </Link>
        </li>
        <li className="nav-item">
          <a className="nav-link text-white" data-bs-toggle="collapse" href="#submenu1">
            <i className="bi bi-folder"></i> Surat
          </a>
          <div className="collapse show" id="submenu1">
            <ul className="nav flex-column ms-3">
              {loading && (
                <li className="nav-item text-white small">Loading daftar surat...</li>
              )}
              {!loading && surat.length === 0 && (
                <li className="nav-item text-white small">Tidak ada data surat.</li>
              )}
              {surat.map((surah) => (
                <li key={surah.nomor} className="nav-item">
                  <Link to={`/surat/${surah.nomor}`} className="nav-link text-white">
                    {surah.nomor}. {surah.namaLatin}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
