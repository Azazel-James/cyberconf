import {BASE_URL} from "../constants/serviceConst.js";

const url = `/conferences`;

export async function request(path, signal) {
    const response = await fetch(`${BASE_URL}${path}`, {signal});

    if (!response.ok) {
        if (response.status === 404) {
            throw new Error("404");
        } else {
            throw new Error(`HTTP ${response.status}`);
        }
    }
    return response.json();
}

export async function getConferences(signal) {
    return await request(url, signal);
}