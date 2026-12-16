import { useState } from "react";

const empty = {
    titre: "",
    entreprise: "",
    ville: "",
    domaine: "",
    duree: "",
    description: "",
};

export default function StageForm({ stage, onSubmit, onCancel }) {
    const [form, setForm] = useState(
        stage
            ? {
                titre: stage.titre,
                entreprise: stage.entreprise,
                ville: stage.ville,
                domaine: stage.domaine,
                duree: stage.duree,
                description: stage.description,
            }
            : empty
    );

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        onSubmit(form);
    }

    const inputClass = "w-full border rounded-lg px-3 py-2";

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
            <form
                onSubmit={handleSubmit}
                className="bg-white rounded-xl p-6 max-w-lg w-full space-y-3"
            >
                <h2 className="text-xl font-bold">
                    {stage ? "Modifier l'offre" : "Ajouter une offre"}
                </h2>

                <input name="titre" value={form.titre} onChange={handleChange}
                    placeholder="Titre" maxLength={150} required className={inputClass} />
                <input name="entreprise" value={form.entreprise} onChange={handleChange}
                    placeholder="Entreprise" maxLength={100} required className={inputClass} />
                <input name="ville" value={form.ville} onChange={handleChange}
                    placeholder="Ville" maxLength={100} required className={inputClass} />
                <input name="domaine" value={form.domaine} onChange={handleChange}
                    placeholder="Domaine" maxLength={100} required className={inputClass} />
                <input name="duree" value={form.duree} onChange={handleChange}
                    placeholder="Durée (ex : 2 mois)" maxLength={50} required className={inputClass} />
                <textarea name="description" value={form.description} onChange={handleChange}
                    placeholder="Description" rows={4} required className={inputClass} />

                <div className="flex gap-2 justify-end">
                    <button type="button" onClick={onCancel}
                        className="bg-gray-300 rounded-lg px-4 py-2 hover:bg-gray-400">
                        Annuler
                    </button>
                    <button type="submit"
                        className="bg-indigo-600 text-white rounded-lg px-4 py-2 hover:bg-indigo-700">
                        Enregistrer
                    </button>
                </div>
            </form>
        </div>
    );
}