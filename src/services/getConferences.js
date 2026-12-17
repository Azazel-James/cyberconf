import {BASE_URL, DEFAULT_HEADERS} from "../constants/serviceConst.js";

const url = `/conferences`;

export async function request(path, signal) {
    const response = await fetch(`${BASE_URL}${path}`, {signal});
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
}

export async function getConferences(signal) {
    return await request(url, signal);
}