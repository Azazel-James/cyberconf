export async function getToken() {
    const response = await fetch('http://localhost:4555/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 'admin', password: 'admin' }),
    });
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message);
    }
    return data
}