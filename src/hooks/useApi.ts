import { useState } from 'react';
import api from "@/config/axiosConfig";   

const useApi = (url: string) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);


  const fetchData = async (method = 'GET', body = null, params = {}) => {
    setLoading(true);
    setError(null);

    try {
      let response;
      if (method === 'GET') {
        response = await api.get(url, { params });
      } else if (method === 'POST') {
        response = await api.post(url, body);
      } else {
        throw new Error('Unsupported method type');
      }
      if(response.data.status === 0){
      setData(response.data);
    // }else if(response.data.status === -1){
    //   localStorage.removeItem("token");
    //   localStorage.removeItem("email");
    //   navigate("/auth");
    }else{
      setError("Something went wrong!Please try again.")
    }
    } catch (err) {
      console.log(err);
      setError("Something went wrong!Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fetchData };
};

export default useApi;