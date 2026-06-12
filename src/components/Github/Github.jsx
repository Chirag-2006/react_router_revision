// import { useEffect, useState } from "react";

import { useLoaderData } from "react-router-dom";

function Github() {
  const data = useLoaderData();

  // const [data, setData] = useState({});

  // useEffect(() => {
  //   fetch("https://randomuser.me/api/")
  //     .then((response) => response.json())
  //     .then((data) => {
  //       // console.log(data);
  //       setData(data.results[0]);
  //     })
  //     .catch((err) => {
  //       console.log("Error", err);
  //     });
  // }, []);

  // github user
  // const [data, setData] = useState({});

  // useEffect(() => {
  //   fetch("https://api.github.com/users/Chirag-2006")
  //     .then((response) => response.json())
  //     .then((data) => {
  //       // console.log(data);
  //       setData(data);
  //     })
  //     .catch((err) => {
  //       console.log("Error", err);
  //     });
  // }, []);

  return (
    <>
      <div className="container mx-auto p-4 bg-gray-600 text-white text-4xl text-center">
        Random User
        <div className="flex flex-1 items-center justify-between ">
          <img
            // src={data?.picture?.large}
            src={data.avatar_url}
            alt="github photo"
            width={300}
            className="rounded-lg"
          />
          <div className="flex justify-center items-center w-full">
            <h1>name {data.name}</h1>
          </div>
        </div>
      </div>
    </>
  );
}

export default Github;
