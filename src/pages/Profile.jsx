import MainLayout from "../layouts/MainLayout";
import { useParams, useNavigate } from "react-router-dom";

import mockUsers from "../mock/users.json";
import posts from "../mock/posts.json";

const Profile = () => {

  const navigate = useNavigate();

  const handleDelete = () => {

  const savedUsers =
    JSON.parse(localStorage.getItem("users")) || [];

  // remove selected user
  const updatedUsers = savedUsers.filter(
    (user) => String(user.id) !== String(id)
  );

  // save updated array
  localStorage.setItem(
    "users",
    JSON.stringify(updatedUsers)
  );

  alert("Profile Deleted!");

  navigate("/explore");
};

  const { id } = useParams();

  // users from localStorage
  const savedUsers =
    JSON.parse(localStorage.getItem("users")) || [];

  // combine mock + saved users
  const allUsers = [
    ...mockUsers,
    ...savedUsers
  ];

  // find current user
  const user = allUsers.find(
    (u) => String(u.id) === String(id)
  );

  // user posts
  const userPosts = posts.filter(
    (post) => String(post.id) === String(id)
  );

  // if user not found
  if (!user) {

    return (
      <MainLayout>
        <h1 className="text-3xl font-bold">
          User Not Found
        </h1>
      </MainLayout>
    );
  }

  return (

    <MainLayout>

      <div className="grid md:grid-cols-3 gap-8">

        {/* LEFT SIDE */}
        <div className="bg-white p-6 rounded-2xl shadow">

          <img
            src={user.profileImage}
            alt={user.name}
            className="w-32 h-32 rounded-full mx-auto"
          />

          <button
            onClick={() =>
              navigate(`/edit-profile/${user.id}`)
            }
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg mt-4 w-full"
          >
            Edit Profile
          </button>

          <h1 className="text-3xl font-bold text-center mt-4">
            {user.name}
          </h1>

          <p className="text-gray-500 text-center mt-2">
            {user.role}
          </p>

          <p className="text-center mt-4">
            {user.bio}
          </p>

          {/* Skills */}
          <div className="mt-6">

            <h2 className="font-bold mb-3">
              Skills
            </h2>

            <div className="flex flex-wrap gap-2">

              {user.skills?.map((skill, index) => (

                <span
                  key={index}
                  className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

          {/* Social Links */}
          <div className="mt-6 space-y-2">

            {user.github && (
              <a
                href={user.github}
                target="_blank"
                className="block text-blue-600"
              >
                GitHub
              </a>
            )}

            {user.linkedin && (
              <a
                href={user.linkedin}
                target="_blank"
                className="block text-blue-600"
              >
                LinkedIn
              </a>
            )}

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="md:col-span-2">

          <h2 className="text-2xl font-bold mb-5">
            Recent Posts
          </h2>

          <div className="space-y-5">

            {userPosts.length > 0 ? (

              userPosts.map((post) => (

                <div
                  key={post.id}
                  className="bg-white p-5 rounded-2xl shadow"
                >

                  <p className="text-lg">
                    {post.content}
                  </p>

                  <div className="mt-4 text-gray-500">
                    ❤️ {post.likes} Likes
                  </div>
                 {savedUsers.some(
                    (savedUser) =>
                      String(savedUser.id) === String(user.id)
                  ) && (

                    <div className="space-y-3 mt-4 flex">
                      <button
                        onClick={handleDelete}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg w-35 ml-auto"
                      >
                        Delete Profile
                      </button>

                    </div>

                  )}
                </div>

              ))

            ) : (

              <div className="bg-white p-5 rounded-2xl shadow">
                No Posts Yet
              </div>

            )}

          </div>

        </div>

      </div>

    </MainLayout>
  );
};

export default Profile;