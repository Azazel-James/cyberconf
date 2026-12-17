import {request} from "./getConferences.js";

export async function getConferenceByID(id, signal) {
    return await request(`/conference/${id}`, signal);
}