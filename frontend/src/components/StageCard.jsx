export default function StageCard({ stage, onDetails, onEdit, onDelete }) {
    return (
        <div className="bg-white rounded-xl shadow p-5 flex flex-col gap-2 hover:shadow-lg transition">
            <h2 className="text-lg font-semibold text-gray-800">{stage.titre}</h2>
            <p className="text-indigo-600 font-medium">{stage.entreprise}</p>
            <p className="text-sm text-gray-600">📍 {stage.ville}</p>
            <p className="text-sm text-gray-600">🏷️ {stage.domaine}</p>
            <p className="text-sm text-gray-600">⏱️ {stage.duree}</p>

            <button
                onClick={() => onDetails(stage.id)}
                className="mt-3 bg-indigo-600 text-white rounded-lg py-2 hover:bg-indigo-700"
            >
                Voir les détails
            </button>

            <div className="flex gap-2">
                {onEdit && (
                    <button
                        onClick={() => onEdit(stage)}
                        className="flex-1 bg-amber-500 text-white rounded-lg py-1.5 hover:bg-amber-600"
                    >
                        Modifier
                    </button>
                )}
                {onDelete && (
                    <button
                        onClick={() => onDelete(stage.id)}
                        className="flex-1 bg-red-600 text-white rounded-lg py-1.5 hover:bg-red-700"
                    >
                        Supprimer
                    </button>
                )}
            </div>
        </div>
    );
}