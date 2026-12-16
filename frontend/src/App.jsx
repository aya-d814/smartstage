import { useState, useEffect } from "react";
import Header from "./components/Header";
import StageCard from "./components/StageCard";
import StageForm from "./components/StageForm";
import {
  getStages,
  getStageById,
  createStage,
  updateStage,
  deleteStage,
} from "./services/stageService";

export default function App() {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [search, setSearch] = useState("");
  const [ville, setVille] = useState("");
  const [selected, setSelected] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  async function loadStages() {
    try {
      setError(null);
      setStages(await getStages());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStages();
  }, []);

  async function handleDetails(id) {
    try {
      setActionError(null);
      setSelected(await getStageById(id));
    } catch (e) {
      setActionError(e.message);
    }
  }

  function openAdd() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(stage) {
    setEditing(stage);
    setFormOpen(true);
  }

  async function handleSave(data) {
    try {
      setActionError(null);
      if (editing) {
        await updateStage(editing.id, data);
      } else {
        await createStage(data);
      }
      setFormOpen(false);
      setEditing(null);
      await loadStages();
    } catch (e) {
      setActionError(e.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Voulez-vous vraiment supprimer cette offre ?")) return;
    try {
      setActionError(null);
      await deleteStage(id);
      setSelected(null);
      await loadStages();
    } catch (e) {
      setActionError(e.message);
    }
  }

  function reset() {
    setSearch("");
    setVille("");
  }

  const villes = [...new Set(stages.map((s) => s.ville))];

  const filtered = stages.filter(
    (s) =>
      s.titre.toLowerCase().includes(search.toLowerCase()) &&
      (ville === "" || s.ville === ville)
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="text"
            placeholder="Rechercher par titre..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border rounded-lg px-3 py-2 bg-white"
          />
          <select
            value={ville}
            onChange={(e) => setVille(e.target.value)}
            className="border rounded-lg px-3 py-2 bg-white"
          >
            <option value="">Toutes les villes</option>
            {villes.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
          <button
            onClick={reset}
            className="bg-gray-300 rounded-lg px-4 py-2 hover:bg-gray-400"
          >
            Réinitialiser
          </button>
          <button
            onClick={openAdd}
            className="bg-green-600 text-white rounded-lg px-4 py-2 hover:bg-green-700"
          >
            + Ajouter
          </button>
        </div>

        {actionError && (
          <p className="mb-4 bg-red-100 text-red-700 rounded-lg px-4 py-2">
            {actionError}
          </p>
        )}

        {loading && <p className="text-center">Chargement...</p>}
        {error && (
          <p className="text-center text-red-600">{error}</p>
        )}

        {!loading && !error && (
          <>
            <p className="mb-4 text-gray-700">{filtered.length} résultat(s)</p>

            {filtered.length === 0 ? (
              <p className="text-center text-gray-500">
                Aucune offre ne correspond à votre recherche.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((s) => (
                  <StageCard
                    key={s.id}
                    stage={s}
                    onDetails={handleDetails}
                    onEdit={openEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-lg w-full">
            <h2 className="text-2xl font-bold mb-2">{selected.titre}</h2>
            <p className="text-indigo-600 font-medium">{selected.entreprise}</p>
            <p className="text-sm text-gray-600 mb-3">
              {selected.ville} · {selected.domaine} · {selected.duree}
            </p>
            <p className="text-gray-700 mb-4">{selected.description}</p>
            <button
              onClick={() => setSelected(null)}
              className="bg-indigo-600 text-white rounded-lg px-4 py-2 hover:bg-indigo-700"
            >
              Fermer
            </button>
          </div>
        </div>
      )}

      {formOpen && (
        <StageForm
          stage={editing}
          onSubmit={handleSave}
          onCancel={() => {
            setFormOpen(false);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}