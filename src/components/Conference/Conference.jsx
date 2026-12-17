import {useConferences} from "../../hooks/useConferences.js";
import {Status} from "../shared/Status/Status.jsx";
import {ConferenceCard} from "./ConferenceCard/ConferenceCard.jsx";

export function Conference() {

    const { conferences, loading, error } = useConferences();

    return (
        <div className="flex justify-around w-full gap-5 p-5">
            <Status loading={loading} error={error}>
                {conferences.map((conference) => (
                    <ConferenceCard key={conference.id} conference={conference} />
                ))}
            </Status>
        </div>
    )
}