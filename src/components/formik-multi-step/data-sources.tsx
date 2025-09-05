import React from "react";

const DataSources = () => {
  const dataSources = [
    {
      id: "workspace",
      name: "workspace",
      description:
        "The table 'workspace' in schema 'public' stores information about individual workspaces, likely with...",
      lastUpdate: "23rd Mar 2025, 4:47 PM",
      metadataStatus: {
        connectivity: true,
        schemaDefinition: true,
        embeddingStatus: true,
      },
      progress: 57,
    },
    {
      id: "user_workspace_link",
      name: "user_workspace_link",
      description:
        "The 'user_workspace_link' table in the 'public' schema maps users to workspaces, defining their role...",
      lastUpdate: "23rd Mar 2025, 4:47 PM",
      metadataStatus: {
        connectivity: true,
        schemaDefinition: true,
        embeddingStatus: true,
      },
      progress: 53,
    },
    {
      id: "user_workspace_domain_link",
      name: "user_workspace_domain_link",
      description:
        "The 'user_workspace_domain_link' table maps users within specific workspaces to domains, controlling...",
      lastUpdate: "23rd Mar 2025, 4:47 PM",
      metadataStatus: {
        connectivity: false,
        schemaDefinition: true,
        embeddingStatus: true,
      },
      progress: 0,
    },
    {
      id: "user",
      name: "user",
      description:
        "The 'user' table in the 'public' schema stores information about users of an application. It tracks...",
      lastUpdate: "23rd Mar 2025, 4:47 PM",
      metadataStatus: {
        connectivity: true,
        schemaDefinition: true,
        embeddingStatus: true,
      },
      progress: 52,
    },
  ];

  return (
    <div className="p-4">
      <div className="flex justify-end mb-4">
        <button className="px-4 py-2 bg-gray-200 rounded-md">
          SELECTED (0)
        </button>
        <button className="ml-2 px-4 py-2 bg-black text-white rounded-md">
          SELECT ALL
        </button>
        <button className="ml-2 px-4 py-2 bg-gray-200 rounded-md">CLEAR</button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {dataSources.map((source) => (
          <div
            key={source.id}
            className="border rounded-md p-4 shadow-sm bg-white"
          >
            <div className="flex items-center justify-between">
              <input type="checkbox" id={source.id} />
              <div className="text-sm font-medium">{source.name}</div>
              <div className="text-green-500 font-bold">{source.progress}%</div>
            </div>
            <p className="text-sm text-gray-500 mt-2">{source.description}</p>
            <p className="text-xs text-gray-400 mt-2">
              Last update: {source.lastUpdate}
            </p>
            <div className="mt-2">
              <p className="text-sm font-medium">Metadata Retrieval Status:</p>
              <ul className="text-xs text-gray-500">
                <li>
                  Connectivity:{" "}
                  <span
                    className={
                      source.metadataStatus.connectivity
                        ? "text-green-500"
                        : "text-red-500"
                    }
                  >
                    {source.metadataStatus.connectivity ? "✔" : "✘"}
                  </span>
                </li>
                <li>
                  Fetched Schema Definition:{" "}
                  <span
                    className={
                      source.metadataStatus.schemaDefinition
                        ? "text-green-500"
                        : "text-red-500"
                    }
                  >
                    {source.metadataStatus.schemaDefinition ? "✔" : "✘"}
                  </span>
                </li>
                <li>
                  Embedding Status:{" "}
                  <span
                    className={
                      source.metadataStatus.embeddingStatus
                        ? "text-green-500"
                        : "text-red-500"
                    }
                  >
                    {source.metadataStatus.embeddingStatus ? "✔" : "✘"}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DataSources;
