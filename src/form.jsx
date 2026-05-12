import React, { useEffect, useState } from "react";
import axios from "axios";
const Form = () => {
  const [abc, setAbc] = useState(0);
  const [api, setApi] = useState([]);
  console.log("counter is update", abc);
  useEffect(() => {
    console.log("counter is Loading.....");
    const validCounter = async () => {
      let result = await axios.get(
        "https://jsonplaceholder.typicode.com/users",
      );
      setApi(result.data);
    };
    validCounter();
  }, [abc]);

  return (
    <>
      <div className="justify-center items-center h-screen">
        <div>
          <h1 className="text-center text-4xl">Counter App</h1>
        </div>
        <div className="bg-[#45423F] py-20 mx-5 mt-4 rounded-sm">
          <h1 className="text-center mt-1 text-white text-2xl">
            Counter : {abc}
          </h1>
          <div className="items-center justify-center flex mt-4">
            <button
              onClick={() => setAbc(abc + 1)}
              className="px-6 py-2 bg-gray-900 rounded-sm text-shadow-white text-white"
            >
              Increment
            </button>
            <button
              onClick={() => setAbc(abc - 1)}
              className="px-6 py-2 bg-gray-900 rounded-sm text-shadow-white text-white ml-4"
            >
              Decrement
            </button>
            <button
              onClick={() => setAbc(0)}
              className="px-6 py-2 bg-gray-900 rounded-sm text-shadow-white text-white ml-4"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5 mt-10 px-10">
        {api.map((val, index) => {
          return (
            <div
              className="bg-sky-700"
              className="flex justify-center mt-2"
              key={index}
            >
              <div className="bg-gray-900 text-white w-80 p-9 h-40 rounded-lg shadow-lg text-center items-center">
                <ul>
                  <li>{val.name}</li>
                  <li>{val.username}</li>
                  <li>{val.email}</li>
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Form;
