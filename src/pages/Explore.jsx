import { useEffect, useState } from "react";

import MainLayout from "../layouts/MainLayout";

import DeveloperCard from "../components/explore/DeveloperCard/DeveloperCard";

import { getUsers } from "../services/userService";

const Explore = () => {

  const [developers, setDevelopers] =
    useState([]);

  useEffect(() => {

    const fetchDevelopers = async () => {

      const data = await getUsers();

      setDevelopers(data);
    };

    fetchDevelopers();

  }, []);

  return (
    <MainLayout>

      <h1 className="text-3xl font-bold mb-6">
        Explore Developers
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {developers.map((developer) => (

          <DeveloperCard
            key={developer.id}
            developer={developer}
          />

        ))}

      </div>

    </MainLayout>
  );
};

export default Explore;