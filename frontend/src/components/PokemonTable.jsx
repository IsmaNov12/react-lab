import { useEffect, useState } from "react";

export default function UserTable() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=15");
        if (!response.ok) throw new Error("Error al cargar los usuarios");
        const data = await response.json();

        const formatted = data.results.map((pokemon, index) => ({
          id: index + 1,
          nombre: pokemon.name,
          email: `${pokemon.name}@pokedex.com`,
          img: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`
        }));

        setUsers(formatted);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading)
    return (
      <div className="w-full flex items-center justify-center py-20">
        <div className="text-center">
          <div className="relative w-16 h-16 mx-auto mb-4">
            <div className="absolute inset-0 rounded-full border-4 border-red-200"></div>
            <div className="absolute inset-0 rounded-full border-4 border-red-600 border-t-transparent animate-spin"></div>
          </div>
          <p className="text-gray-600 font-medium">Cargando usuarios...</p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="w-full flex items-center justify-center py-20">
        <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 max-w-md text-center">
          <p className="text-red-600 font-semibold">{error}</p>
        </div>
      </div>
    );

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">
          Lista de Usuarios
        </h1>
        <p className="text-gray-500 text-sm">
          Total: {users.length} usuarios registrados
        </p>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-red-600 text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">ID</th>
              <th className="px-6 py-3 text-center text-sm font-semibold">Avatar</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Nombre</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Email</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {users.map((user, index) => (
              <tr
                key={user.id}
                className={`transition-colors ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50"
                } hover:bg-yellow-50`}
              >
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  {user.id}
                </td>
                <td className="px-6 py-4 text-center">
                  <img 
                    src={user.img} 
                    alt={user.nombre} 
                    className="w-12 h-12 mx-auto"
                  />
                </td>
                <td className="px-6 py-4 text-sm text-gray-700 capitalize">
                  {user.nombre}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {user.email}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {users.length === 0 && !loading && (
        <div className="text-center py-12 text-gray-500">
          No hay usuarios para mostrar
        </div>
      )}
    </div>
  );
}