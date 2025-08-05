import React, { useEffect, useMemo, useState } from "react";

const API_URL = "https://randomuser.me/api/?results=100";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortedType,setSortedType] = useState('name-asc')
  const [searchTerm, setSearchTerm] = useState("");


  useEffect(() => {
    setLoading(true);
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
      })
      .then((data) => {
        setUsers(data.results); // <-- update here
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

//sorted user
const sortedU = useMemo(() => {

  const sorted = [...users];
  switch(sortedType){
    case 'name-asc':
      return sorted.sort((a, b) => a.name.first.localeCompare(b.name.first));
      case 'name-desc':
        return sorted.sort((a,b)=> b.name.first.localeCompare(a.name.first));
        default: 
        return sorted;
      } 
      console.log(sortedU,"----------------------------------------------------------------------")
},[users,sortedType])


const filteredUsers = useMemo(() => {
  if (!searchTerm.trim()) return users;

  const lower = searchTerm.toLowerCase();

  return users.filter((user) =>
    `${user.name.first} ${user.name.last}`.toLowerCase().includes(lower)
  );
}, [searchTerm, users]);
console.log(filteredUsers,"firltered user----------------------------------------------------------------------------------")

const finalUsers = useMemo(() => {
  return sortedU.filter(user =>
    `${user.name.first} ${user.name.last}`.toLowerCase().includes(searchTerm.toLowerCase())
  );
}, [sortedU, searchTerm]);

  if (loading) return (
    <div className="flex justify-center items-center py-8">
      <span className="inline-block w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></span>
    </div>
  );
  if (error) return <div className="text-center text-red-500 py-8">{error}</div>;

  return (
    <div className="bg-gray-100 min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
        {/* 🔍 Search Input */}
        <input
          type="text"
          placeholder="Search user by name..."
          className="w-full max-w-md px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
  
        {/* 🔀 Sort Buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => setSortedType("name-asc")}
            className={`px-6 py-2 rounded font-semibold ${
              sortedType === "name-asc"
                ? "bg-green-600 text-white"
                : "bg-green-200 text-black"
            }`}
          >
            A-Z
          </button>
          <button
            onClick={() => setSortedType("name-desc")}
            className={`px-6 py-2 rounded font-semibold ${
              sortedType === "name-desc"
                ? "bg-red-600 text-white"
                : "bg-red-200 text-black"
            }`}
          >
            Z-A
          </button>
        </div>
  
        {/* 🧾 User Table */}
        <div className="w-full bg-white rounded-xl shadow-lg overflow-x-auto p-6">
          <table className="min-w-full border-separate border-spacing-x-10 border-spacing-y-6">
            <thead>
              <tr>
                <th className="text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Avatar</th>
                <th className="text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Name</th>
                <th className="text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Username</th>
                <th className="text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Email</th>
                <th className="text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Address</th>
                <th className="text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Phone</th>
                <th className="text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Nationality</th>
              </tr>
            </thead>
            <tbody>
              {finalUsers.map((user, idx) => (
                <tr
                  key={user.login.uuid}
                  className={
                    idx % 2 === 0
                      ? "bg-gray-50 hover:bg-gray-100 transition"
                      : "bg-white hover:bg-gray-50 transition"
                  }
                >
                  <td className="whitespace-nowrap">
                    <img
                      src={user.picture.thumbnail}
                      alt={`${user.name.first} ${user.name.last}`}
                      className="rounded-full w-12 h-12 border border-gray-300 shadow-sm mx-auto"
                    />
                  </td>
                  <td className="whitespace-nowrap font-semibold text-gray-900">
                    {user.name.title} {user.name.first} {user.name.last}
                  </td>
                  <td className="whitespace-nowrap text-gray-700">
                    {user.login.username}
                  </td>
                  <td className="whitespace-nowrap text-blue-600 underline break-all">
                    {user.email}
                  </td>
                  <td className="whitespace-nowrap">
                    <div className="text-gray-600 text-sm">
                      {user.location.street.number} {user.location.street.name},<br />
                      {user.location.city}, {user.location.state},<br />
                      {user.location.country}, {user.location.postcode}
                    </div>
                  </td>
                  <td className="whitespace-nowrap text-gray-700">{user.phone}</td>
                  <td className="whitespace-nowrap text-gray-700">{user.nat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}