import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;
const Clearchat = ({ setClearChat }) => {
  let [data, setData] = useState("Clear Chat");
  const navigate = useNavigate();
  useEffect(() => {
    if (data !== "Chat cleared") return;

    const timer = setTimeout(() => {
      setData("Clear Chat");
    }, 2000); // 2000 ms = 2 seconds

    return () => clearTimeout(timer);
  }, [data]);
  async function deleteHistory() {
    try {
      const response = await axios.post(`${BACKEND_URI}/clearchat`);
      setData("Chat cleared");
      setClearChat(1);
      return response;
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <button
        className={`cursor-pointer w-full rounded-2xl ${data==="Chat cleared"?"bg-green-500":"bg-red-500"}  text-2xl h-16 border my-8 flex items-center justify-center`}
        onClick={deleteHistory}
      >
        {data}
      </button>
    </>
  );
};

export default Clearchat;
