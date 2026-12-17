import {useParams} from "react-router";
import {useConference} from "../../../hooks/useConference.js";
import {Status} from "../../shared/Status/Status.jsx";

export function ConferenceDetail() {
    const { id } = useParams();
    const { conference, loading, error } = useConference(id);

    if (loading || error || !conference) {
        return <Status loading={loading} error={error} />;
    }
    const date = new Date(conference.date);
    const primary = conference.design.mainColor;
    const secondary =  conference.design.secondColor;
    return (
        <div className="flex flex-col p-5 gap-2">
            <Status loading={loading} error={error} />
            <h1 style={{color: primary}} className="text-center py-3 text-5xl">{conference.title}</h1>
            <div className="w-1/2 mx-auto"><img src={conference.img} alt={conference.title} /><p className="text-lg text-center">{conference.description}</p></div>

            <div className="w-4/5 mx-auto">
                <p>Rendez-vous le <span className="font-semibold">{date.toLocaleDateString('fr-FR', {weekday: "long", day: "numeric", month: "long", year: "numeric"})}</span></p>
                <p>Durée: {conference.duration ? `${conference.duration}h` : "Inconnue"}</p>
                <p className="py-3">{conference.content}</p>
            </div>
            <div style={{backgroundColor: secondary}} className="flex md:flex-row md:gap-5 flex-col justify-around border-t-4  text-gray-100 p-5 border-gray-300">
            <div>
                <h3 className="text-2xl py-1 font-semibold">Intervenants:</h3>
                <ul>
                    {conference.speakers?.map((speaker) => (
                        <li key={speaker._id}>{speaker.firstname} {speaker.lastname}</li>
                    ))}
                </ul>
            </div>
            <div>
                <h3 className="text-2xl py-1 font-semibold">Parties prenantes:</h3>
                <ul>
                    {conference.stakeholders?.map((stakeholder) => (
                        <li key={stakeholder._id}><span className="font-semibold">{stakeholder.firstname} {stakeholder.lastname}</span>: {stakeholder.job ? `${stakeholder.job}` : null}
                            <img src={stakeholder.img ? `${stakeholder.img}` : null} alt={stakeholder.lastname} />
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <h3 className="text-2xl py-1 font-semibold">Adresse:</h3>
                <p className="text-lg">{conference.osMap?.addressl1}</p>
                <p>{conference.osMap?.addressl2}</p>
                <p>{conference.osMap?.postalCode}, {conference.osMap?.city} </p>
                <p>Coordonnées: {conference.osMap?.coordinates.join(", ")}</p>
            </div>
            </div>
        </div>
    )
}