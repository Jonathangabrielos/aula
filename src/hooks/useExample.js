import { useState, useEffect } from 'react';

const useExample = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        // Example logic to fetch data or perform an action
        const fetchData = async () => {
            try {
                const response = await fetch('https://api.example.com/data');
                const result = await response.json();
                setData(result);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, []);

    return data;
};

export default useExample;