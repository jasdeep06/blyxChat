function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

interface Tab {
  name: string;
  current: boolean;
  count?: number;
}

interface TabsProps {
  tabs: Tab[];
  onChange: (tab: Tab) => void;
}

export default function Tabs({ tabs, onChange }: TabsProps) {
  // console.log("tabs:", tabs);
  return (
    <div>
      <div className="sm:hidden">
        <label htmlFor="tabs" className="sr-only">
          Select a tab
        </label>
        {/* Use an "onChange" listener to redirect the user to the selected tab URL. */}
        <select
          id="tabs"
          name="tabs"
          className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
          defaultValue={
            tabs.find((tab) => tab.current)?.name || tabs[0]?.name || ""
          }
        >
          {tabs.map((tab) => (
            <option key={tab.name}>{tab.name}</option>
          ))}
        </select>
      </div>
      <div className="hidden sm:block">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            {tabs.map((tab) => (
              <a
                key={tab.name}
                className={classNames(
                  tab.current
                    ? "border-indigo-500 text-indigo-600"
                    : "border-transparent text-gray-500",
                  // NOTE: Don't show hover states if the tab is "empty":
                  !tab.current && tab.count
                    ? "hover:text-gray-700 hover:border-gray-200"
                    : "",
                  "whitespace-nowrap flex py-4 px-1 border-b-2 font-medium text-xl",
                  tab.count ? "cursor-pointer" : "curser-none"
                )}
                aria-current={tab.current ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault();

                  if (!tab.count) return;

                  onChange(tab);
                }}
              >
                {tab.name}
                {tab.count !== undefined ? (
                  <span
                    className={classNames(
                      tab.current
                        ? "bg-indigo-100 text-indigo-600 py-1"
                        : "bg-gray-100 text-gray-500 py-0.5",
                      "hidden ml-3 px-2.5 rounded-full text-base font-medium md:inline-block"
                    )}
                  >
                    {tab.count}
                  </span>
                ) : null}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
