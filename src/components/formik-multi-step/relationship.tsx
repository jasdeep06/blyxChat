import React from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
} from "reactflow";
import "reactflow/dist/style.css";

const Relationships = () => {
  // Define the nodes (tables)
  const nodes: Node[] = [
    {
      id: "1",
      type: "default",
      position: { x: 0, y: 0 },
      data: {
        label: (
          <div>
            <strong>user_workspace_link</strong>
            <ul className="text-xs">
              <li>user_id</li>
              <li>workspace_id</li>
              <li>role</li>
              <li>created_at</li>
              <li>last_activity</li>
              <li>domain_mapping_id</li>
              <li>full_domain_access</li>
            </ul>
          </div>
        ),
      },
    },
    {
      id: "2",
      type: "default",
      position: { x: 300, y: 0 },
      data: {
        label: (
          <div>
            <strong>workspaces</strong>
            <ul className="text-xs">
              <li>description</li>
              <li>name</li>
              <li>virtual_de_producer</li>
              <li>virtual_embedding_producer</li>
              <li>virtual_embedding_model</li>
              <li>virtual_de_model</li>
              <li>x_public</li>
              <li>x_active</li>
              <li>registration_at</li>
              <li>created_by_id</li>
              <li>created_date</li>
              <li>last_updated_date</li>
            </ul>
          </div>
        ),
      },
    },
    {
      id: "3",
      type: "default",
      position: { x: 600, y: 0 },
      data: {
        label: (
          <div>
            <strong>user</strong>
            <ul className="text-xs">
              <li>full_name</li>
              <li>username</li>
              <li>email</li>
              <li>hashed_password</li>
              <li>is_active</li>
              <li>is_super_user</li>
              <li>created</li>
              <li>last_updated</li>
            </ul>
          </div>
        ),
      },
    },
  ];

  // Define the edges (relationships)
  const edges: Edge[] = [
    { id: "e1-2", source: "1", target: "2", animated: true },
    { id: "e2-3", source: "2", target: "3", animated: true },
  ];

  return (
    <div style={{ height: "500px", width: "100%" }}>
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
};

export default Relationships;
