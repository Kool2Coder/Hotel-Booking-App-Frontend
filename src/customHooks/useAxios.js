import { useEffect, useState } from "react";
import axios from 'axios';
function useAxios(url){
    const [Data, setData] = useState([]);
    useEffect(()=>{
        axios.get(url)
        .then(response=>{
            setData(response.data);
        })
        .catch(error=>{
            console.log('Error fetching data: ', error);
        });
    },[url]);
    return [Data];
};
export default useAxios;