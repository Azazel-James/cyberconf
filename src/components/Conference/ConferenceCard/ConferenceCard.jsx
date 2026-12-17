import {Link} from "react-router";

export function ConferenceCard({conference}) {
    const date = new Date(conference.date);
    return (
        <>
            <div className="bg-purple-100 rounded-2xl flex flex-col gap-2 shadow-lg shadow-purple-500/50 p-5">
                <img src={conference.img} alt={conference.title} />
                <p>Rendez-vous le <span className="font-semibold">{date.toLocaleDateString('fr-FR', {weekday: "long", day: "numeric", month: "long", year: "numeric"})}</span> pour:</p>
                <Link className="text-2xl text-center py-3 underline underline-offset-1" to={`/conference/${conference.id}`}>{conference.title}</Link>
                <p className="py-2"><span className="font-semibold">Sujet du jour:</span> {conference.description}</p>
            </div>
        </>
    )
}