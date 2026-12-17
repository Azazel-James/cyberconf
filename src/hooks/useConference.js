import {useEffect, useState} from "react";
import {getConferenceByID} from "../services/getConferenceByID.js";
import {useNavigate} from "react-router";

export function useConference(id) {
    const [conference, setConference] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate(); //used to navigate the user to a new page without interacting

    useEffect(() => {
        const controller = new AbortController();
        const load = async () => {
            try {
                setConference(await getConferenceByID(id, controller.signal));
            } catch (err) {
                if (err.message === '404') navigate('/404');
                if (err.name !== 'AbortError') setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        load();
        return () => controller.abort();
    }, [id]);

    return { conference, loading, error };
}