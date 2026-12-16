const API_URL = "http://localhost:3000/stages";

async function request(url, options) {
    let res;
    try {
        res = await fetch(url, options);
    } catch {
        throw new Error("Serveur indisponible. Vérifiez que le backend est démarré.");
    }

    if (!res.ok) {
        if (res.status === 404) throw new Error("Offre introuvable.");
        let message = `Erreur ${res.status}`;
        try {
            const body = await res.json();
            if (body.message) {
                message = Array.isArray(body.message) ? body.message.join(", ") : body.message;
            }
        } catch {
            // réponse sans JSON
        }
        throw new Error(message);
    }
    return res.json();
}

const jsonHeaders = { "Content-Type": "application/json" };

export const getStages = () => request(API_URL);

export const getStageById = (id) => request(`${API_URL}/${id}`);

export const getStagesByVille = (ville) =>
    request(`${API_URL}/ville/${encodeURIComponent(ville)}`);

export const createStage = (data) =>
    request(API_URL, { method: "POST", headers: jsonHeaders, body: JSON.stringify(data) });

export const updateStage = (id, data) =>
    request(`${API_URL}/${id}`, { method: "PATCH", headers: jsonHeaders, body: JSON.stringify(data) });

export const deleteStage = (id) =>
    request(`${API_URL}/${id}`, { method: "DELETE" });