import { Link, useLocation, useSearchParams } from "react-router-dom";

const SearchPage = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const keyword = searchParams.get("q") || "";
  const groups = location.state?.groups || [];

  const filteredGroups = groups.filter((group) =>
    group.title.toLowerCase().includes(keyword.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Search Results
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Results for: "{keyword}"
            </p>
          </div>

          <Link
            to="/home"
            className="rounded-lg bg-slate-800 px-4 py-2 text-sm text-white hover:bg-slate-700"
          >
            Back to Home
          </Link>
        </div>

        {filteredGroups.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-slate-500">No groups found for "{keyword}"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <h2 className="text-lg font-semibold text-slate-800">
                  {group.title}
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  {group.tasks?.length || 0} tasks
                </p>

                {group.tasks?.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {group.tasks.map((task) => (
                      <li
                        key={task.id}
                        className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700"
                      >
                        {task.title}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
