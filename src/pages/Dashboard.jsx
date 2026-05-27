import MainLayout from "../layouts/MainLayout";

import mockUsers from "../mock/users.json";
import posts from "../mock/posts.json";

import { useNavigate } from "react-router-dom";

const Dashboard = () => {

  const navigate = useNavigate();

  // localStorage users
  const savedUsers =
    JSON.parse(localStorage.getItem("users")) || [];

  // combine users
  const allUsers = [
    ...mockUsers,
    ...savedUsers
  ];

  return (

    <MainLayout>

      {/* Heading */}
      <div className="flex items-center justify-between mb-8">

        <div>

          <h1 className="text-3xl font-bold">
            Dashboard
          </h1>

          <p className="text-gray-500 mt-1">
            Welcome to DevConnect
          </p>

        </div>

        <button
          onClick={() =>
            navigate("/create-profile")
          }
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg"
        >
          Create Profile
        </button>

      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">

        {/* Developers */}
        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-gray-500 text-sm">
            Total Developers
          </h2>

          <p className="text-4xl font-bold mt-3">
            {allUsers.length}
          </p>

        </div>

        {/* Posts */}
        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-gray-500 text-sm">
            Total Posts
          </h2>

          <p className="text-4xl font-bold mt-3">
            {posts.length}
          </p>

        </div>

        {/* Saved Profiles */}
        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-gray-500 text-sm">
            Saved Profiles
          </h2>

          <p className="text-4xl font-bold mt-3">
            {savedUsers.length}
          </p>

        </div>

      </div>

      {/* Recent Developers */}
      <div className="bg-white p-6 rounded-2xl shadow">

        <div className="flex items-center justify-between mb-5">

          <h2 className="text-2xl font-bold">
            Recent Developers
          </h2>

          <button
            onClick={() =>
              navigate("/explore")
            }
            className="text-indigo-600"
          >
            View All
          </button>

        </div>

        <div className="space-y-4">

          {allUsers.slice(0, 5).map((user) => (

            <div
              key={user.id}
              className="flex items-center justify-between border-b pb-4"
            >

              <div className="flex items-center gap-4">

                <img
                  src={user.profileImage}
                  alt={user.name}
                  className="w-14 h-14 rounded-full"
                />

                <div>

                  <h3 className="font-semibold">
                    {user.name}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {user.role}
                  </p>

                </div>

              </div>

              <button
                onClick={() =>
                  navigate(`/profile/${user.id}`)
                }
                className="bg-indigo-100 text-indigo-600 px-4 py-2 rounded-lg"
              >
                View
              </button>

            </div>

          ))}

        </div>

      </div>

    </MainLayout>
  );
};

export default Dashboard;