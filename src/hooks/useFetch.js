import { useState, useEffect } from "react";

function useFetch(apiCall, deps = []) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (typeof apiCall !== "function") {
      console.error("apiCall must be a function");
      return;
    }

    const fetchData = async () => {
      try {
        const response = await apiCall();
        setData(response.data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, deps);

  return { data, loading, error };
}

export default useFetch;
