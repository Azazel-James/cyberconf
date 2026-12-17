import {getToken} from "../services/logIn.js";

const token = await getToken();
export const BASE_URL = 'http://localhost:4555';
export const DEFAULT_HEADERS = {Authorization: `Bearer ${token}`, 'Content-Type': 'application/json'};