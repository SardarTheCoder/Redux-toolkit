import React, { useEffect, useState } from 'react';

export default function SelectedCities() {
  const [countriesData, setCountriesData] = useState([]);
  const [error, setError] = useState(null);
  const [searchInput, setSearchInput] = useState('');
  const [filteredCities, setFilteredCities] = useState([]);
  const [searchAttempted, setSearchAttempted] = useState(false);

  const API_URL = 'https://countriesnow.space/api/v0.1/countries';

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch countries');
        }
        return res.json();
      })
      .then((data) => {
        setCountriesData(data.data);
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, []);

  const handleSearch = () => {
    setSearchAttempted(true);
    if (!searchInput.trim()) {
      setFilteredCities([]);
      return;
    }

    const normalizedSearchInput = searchInput.trim().toLowerCase();
    const found = countriesData.find(
      (item) => item.country.toLowerCase() === normalizedSearchInput
    );

    if (found) {
      setFilteredCities(found.cities);
    } else {
      setFilteredCities([]);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto text-center">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">
        Search Cities by Country
      </h1>

      {/* Input + Button */}
      <div className="flex gap-3 mb-4">
        <input
          type="text"
          placeholder="Enter country name"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSearch();
          }}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={handleSearch}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
        >
          Search
        </button>
      </div>

      {error && <p className="text-red-500 mt-2">{error}</p>}

      {filteredCities.length > 0 ? (
        <div className="mt-6 text-left">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Cities in <span className="text-blue-600">{searchInput}</span>
          </h2>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredCities.map((city, idx) => (
              <li
                key={idx}
                className="bg-white p-4 shadow-md rounded-lg text-gray-700 hover:shadow-lg transition shadow-gray-800"
              >
                {city}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        searchAttempted && (
          <p className="text-gray-500 mt-6">
            No cities found for "<span className="italic">{searchInput}</span>"
          </p>
        )
      )}
    </div>
  );
}
