export function Status({ loading, error, children }) {
    if (loading) return <p>Chargement…</p>;
    if (error) return <p>Erreur : {error}</p>;
    return <>{children}</>;
}