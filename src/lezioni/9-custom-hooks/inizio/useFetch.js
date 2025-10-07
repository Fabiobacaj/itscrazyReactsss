import { useState, useEffect } from 'react';
import axios from 'axios';

const useFetch = (url) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    (async () => {
      setIsLoading(true);
      setError(null);
      try {
        const { data } = await axios.get(url);
        setData(data);
      } catch (error) {
        console.log(error);
        setError(error);
      }
      setIsLoading(false);
    })();
  }, [url]);

  return { data, isLoading, error };
}

export default useFetch;