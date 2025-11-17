import { connect } from "./lib/db";
import { Trash2, Edit2, Plus, X, Check } from 'lucide-react';


// async function getUsers() {
//   const db = await connect();
//   const [rows] = await db.query("SELECT * FROM users");
//   await db.end();
//   return rows;
// }

async function getUsers() {
  const res = await fetch("http://localhost:3000/api/users");
  const users = await res.json();
  return users;
}

export default async function Page() {
  const users = await getUsers();

  console.log(users)

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6">
        

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Mobile</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.user_id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                   
                
                        <td className="py-3 px-4 text-gray-600">{user.user_id}</td>
                        <td className="py-3 px-4 text-gray-600">{user.user_name}</td>
                        <td className="py-3 px-4 text-gray-600">{user.user_email}</td>
                        <td className="py-3 px-4 text-gray-600">{user.user_mobile}</td>
                        <td className="py-3 px-4 text-gray-600">
                        <button type="button" className="bg-red-500 me-5 py-2 px-4 text-white">delete</button>
                        <button type="button" className="bg-green-500 py-2 px-4 text-white">edit</button>
                        </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

         
        </div>
      </div>
    </div>
  );
}
