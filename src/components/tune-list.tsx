import { useEffect, useState, type ChangeEvent } from "react";
import type Tune from "../models/tune";

const TuneList = () => {
  const [tunes, setTunes] = useState<Tune[]>([]);
  const [filteredTunes, setFilteredTunes] = useState<Tune[]>([]);
  const [selectedTune, setSelectedTune] = useState<Tune | null>(null);

  useEffect(() => {
    const getData = async () => {
      try {
        const mixes: Tune[] = await (
          await fetch(`${import.meta.env.BASE_URL}data/tunes.json`)
        ).json();
        setTunes(mixes);
        setFilteredTunes(mixes);
      } catch (err) {
        console.error("TuneList", "getData", err);
      }
    };
    getData();
  }, []);

  const doTitleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setTimeout(() => {
      setFilteredTunes(
        tunes.filter((tune) =>
          tune.name.toLowerCase().includes(e.target.value.toLowerCase())
        )
      );
    }, 500);
  };

  const doCommentSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const filtered = tunes.filter((tune) =>
      tune.comments?.toLowerCase().includes(e.target.value?.toLowerCase())
    );
    setFilteredTunes(filtered);
  };

  return (
    <div>
      <div className="max-w-7xl mx-auto p-4">
        <div className="flex flex-wrap gap-4">
          <div className="flex flex-col">
            <label
              htmlFor="title-search"
              className="text-sm font-medium text-gray-700 mb-1"
            >
              Search titles
            </label>
            <input
              id="title-search"
              type="text"
              onChange={doTitleSearch}
              className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="flex flex-col">
            <label
              htmlFor="comment-search"
              className="text-sm font-medium text-gray-700 mb-1"
            >
              Search comments
            </label>
            <input
              id="comment-search"
              type="text"
              onChange={doCommentSearch}
              className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      <hr className="border-gray-200" />

      {selectedTune && (
        <div className="bg-slate-50 border-b border-gray-200 p-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <h2 className="text-lg font-semibold text-gray-900">
                  {selectedTune.name}
                </h2>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Full path:</span>{" "}
                  <span className="font-mono">{selectedTune.fullPath}</span>
                </p>
                {selectedTune.comments && (
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Comments:</span>{" "}
                    {selectedTune.comments}
                  </p>
                )}
              </div>
              <button
                onClick={() => setSelectedTune(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-x-auto bg-white shadow-md">
        <table className="w-full text-sm table-fixed">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="w-2/5 px-4 py-3 text-left font-semibold text-gray-900">
                Title
              </th>
              <th className="w-2/5 px-4 py-3 text-left font-semibold text-gray-900">
                Path
              </th>
              <th className="w-1/5 px-4 py-3 text-right font-semibold text-gray-900">
                <svg
                  className="w-5 h-5 inline-block"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                </svg>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredTunes.map((tune) => (
              <tr
                key={tune.id}
                onClick={() => setSelectedTune(tune)}
                className={`cursor-pointer hover:bg-gray-50 ${selectedTune?.id === tune.id ? "bg-slate-100" : ""}`}
              >
                <td className="px-4 py-2 text-gray-900 truncate">{tune.name}</td>
                <td className="px-4 py-2 text-gray-600 truncate">{tune.displayPath}</td>
                <td className="px-4 py-2 text-right text-gray-600 truncate">
                  {tune.comments}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TuneList;
