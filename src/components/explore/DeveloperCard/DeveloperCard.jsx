import { useNavigate } from "react-router-dom";

const DeveloperCard = ({ developer }) => {

  const navigate = useNavigate();

  return (

    <div className="bg-white p-6 rounded-2xl shadow">

      <img
        src={developer.profileImage}
        alt={developer.name}
        className="w-20 h-20 rounded-full mx-auto"
      />

      <h2 className="text-2xl font-bold text-center mt-4">
        {developer.name}
      </h2>

      <p className="text-gray-500 text-center">
        {developer.role}
      </p>

      <div className="flex flex-wrap gap-2 mt-4 justify-center">

        {developer.skills.map((skill, index) => (
          <span
            key={index}
            className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm"
          >
            {skill}
          </span>
        ))}

      </div>

      <button
        onClick={() =>
          navigate(`/profile/${developer.id}`)
        }
        className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-xl"
      >
        View Profile
      </button>

    </div>
  );
};

export default DeveloperCard;