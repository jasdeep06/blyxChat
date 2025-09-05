import React, { useState } from "react";

const Validation = () => {
  const [isTargetResponsesOpen, setIsTargetResponsesOpen] = useState(false);
  const [isKpiDefinitionsOpen, setIsKpiDefinitionsOpen] = useState(false);
  const [isKpiItemOpen, setIsKpiItemOpen] = useState(false);

  return (
    <div className="p-4">
      {/* Targeted Responses Validation */}
      <div className="border rounded-md mb-4">
        <div
          className="flex justify-between items-center p-4 cursor-pointer"
          onClick={() => setIsTargetResponsesOpen(!isTargetResponsesOpen)}
        >
          <span className="font-semibold">Targeted Responses Validation</span>
          <span>{isTargetResponsesOpen ? "▼" : "▶"}</span>
        </div>
        {isTargetResponsesOpen && (
          <div className="p-4 border-t">
            <p>Validation content for Targeted Responses goes here.</p>
          </div>
        )}
      </div>

      {/* KPI Definition Validation */}
      <div className="border rounded-md mb-4">
        <div
          className="flex justify-between items-center p-4 cursor-pointer"
          onClick={() => setIsKpiDefinitionsOpen(!isKpiDefinitionsOpen)}
        >
          <span className="font-semibold">KPI Definition Validation</span>
          <span>{isKpiDefinitionsOpen ? "▼" : "▶"}</span>
        </div>
        {isKpiDefinitionsOpen && (
          <div className="p-4 border-t">
            {/* Nested Accordion for KPI Items */}
            <div className="border rounded-md">
              <div
                className="flex justify-between items-center p-4 cursor-pointer"
                onClick={() => setIsKpiItemOpen(!isKpiItemOpen)}
              >
                <span>total_user</span>
                <span>{isKpiItemOpen ? "▼" : "▶"}</span>
              </div>
              {isKpiItemOpen && (
                <div className="p-4 border-t">
                  <p>Validation content for total_user goes here.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Validation;
