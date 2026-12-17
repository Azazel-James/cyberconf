import {useEffect, useState} from "react";
import {getConferences} from "../services/getConferences.js";

export function useConferences() {
    const [conferences, setConferences] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        const load = async () => {
            try {
                setConferences(await getConferences(controller.signal));
            } catch (err) {
                if (err.name !== 'AbortError') setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        load();
        return () => controller.abort();
    }, []);

    return { conferences, loading, error };
}