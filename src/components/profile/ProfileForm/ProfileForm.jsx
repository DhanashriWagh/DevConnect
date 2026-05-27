import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import mockUsers from "../../../mock/users.json";
import MainLayout from "../../../layouts/MainLayout";

const ProfileForm = ({ isEdit }) => {

  const navigate = useNavigate();

  const { id } = useParams();

  const [profileData, setProfileData] = useState({
    name: "",
    role: "",
    bio: "",
    skills: "",
    github: "",
    linkedin: ""
  });

  // Load existing user data in edit mode
  useEffect(() => {

  if (isEdit) {

    const savedUsers =
  JSON.parse(localStorage.getItem("users")) || [];

const users = [
  ...mockUsers,
  ...savedUsers
];

    console.log("All Users:", users);
    console.log("Route ID:", id);

    const existingUser = users.find(
      (user) => String(user.id) === String(id)
    );

    console.log("Existing User:", existingUser);

    if (existingUser) {

      setProfileData({
        name: existingUser.name || "",
        role: existingUser.role || "",
        bio: existingUser.bio || "",

        skills: Array.isArray(existingUser.skills)
          ? existingUser.skills.join(", ")
          : existingUser.skills || "",

        github: existingUser.github || "",
        linkedin: existingUser.linkedin || ""
      });
    }
  }

}, [id, isEdit]);

  // Handle Input Change
  const handleChange = (e) => {

    const { name, value } = e.target;

    setProfileData({
      ...profileData,
      [name]: value
    });
  };

  // Handle Form Submit
  const handleSubmit = (e) => {

  e.preventDefault();

  // ONLY localStorage users
  const savedUsers =
    JSON.parse(localStorage.getItem("users")) || [];

  // EDIT PROFILE
  if (isEdit) {

    const updatedUsers = savedUsers.map((user) =>

      String(user.id) === String(id)

        ? {
            ...user,
            ...profileData,

            skills: profileData.skills
              .split(",")
              .map((skill) => skill.trim())
          }

        : user
    );

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    alert("Profile Updated!");

    navigate(`/profile/${id}`);
  }

  // CREATE PROFILE
  else {

    const newUser = {
      id: Date.now(),

      ...profileData,

      skills: profileData.skills
        .split(",")
        .map((skill) => skill.trim()),

      profileImage:
        "https://i.pravatar.cc/150"
    };

    savedUsers.push(newUser);

    localStorage.setItem(
      "users",
      JSON.stringify(savedUsers)
    );

    alert("Profile Created!");

    navigate(`/profile/${newUser.id}`);
  }
};
  return (

    <MainLayout>

      <div className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md">

        <h2 className="text-2xl font-bold mb-5">

          {isEdit
            ? "Edit Profile"
            : "Create Profile"}

        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={profileData.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <input
            type="text"
            name="role"
            placeholder="Role"
            value={profileData.role}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <textarea
            name="bio"
            placeholder="Write your bio..."
            value={profileData.bio}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <input
            type="text"
            name="skills"
            placeholder="Skills (comma separated)"
            value={profileData.skills}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <input
            type="text"
            name="github"
            placeholder="GitHub URL"
            value={profileData.github}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <input
            type="text"
            name="linkedin"
            placeholder="LinkedIn URL"
            value={profileData.linkedin}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >

            {isEdit
              ? "Update Profile"
              : "Save Profile"}

          </button>

        </form>

      </div>

    </MainLayout>
  );
};

export default ProfileForm;