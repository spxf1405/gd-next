import { useEffect, useMemo } from "react";
import { BracketEdge, FinalMatchEdge } from "./features/flow/edge";
import { CustomNode, FinalNode, FinalOfFinalNode } from "./features/flow/nodes";

import {
  Background,
  Controls,
  MiniMap,
  ReactFlow
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import "./App.css";
import { FINAL_OF_FINAL_NODE_WIDTH, NODE_WIDTH } from "./features/flow/consts";
import { Setting } from "./features/settings";
import { PlayersDialog } from "./features/settings/players";
import { useDimensionStore } from "./store/dismension";
import { useMatchesStore } from "./store/match";
import RoundSelect from "./features/settings/round-select";
import GamingCommandMenu from "./features/settings/search-form";
import { PlayerMatchHistory } from "./features/settings/player-history";

const edgeTypes = {
  bracket: BracketEdge,
  final: FinalMatchEdge,
};

const nodeTypes = {
  final: FinalNode,
  custom: CustomNode,
  finalOfFinal: FinalOfFinalNode,
};

export default function App() {
  const { initTourInfo, tourInfo } = useMatchesStore();
  const { width, height, setSize } = useDimensionStore();

  // const { setViewport } = useReactFlow();

  const { nodes, edges } = useMemo(() => {
    const {
      brackets: {
        winner: { flow: wbFlow = { nodes: [], edges: [] } } = {},
        loser: { flow: lbFlow = { nodes: [], edges: [] } } = {},
      } = {},
    } = tourInfo ?? {};

    return {
      nodes: [...wbFlow.nodes, ...lbFlow.nodes],
      edges: [...wbFlow.edges, ...lbFlow.edges],
    };
  }, [tourInfo]);

  console.log("nodes", nodes);

  const finalNode = useMemo(() => {
    const wbFinals = nodes.filter(
      (node) => node.id.startsWith("WB") && node.type === "final"
    );

    if (wbFinals.length) {
      const finalX = wbFinals[0].position.x;

      console.log("1", finalX);
      console.log("2");
      return [
        {
          id: "final-of-final",
          type: "finalOfFinal",
          position: {
            // x: finalX + ((FINAL_OF_FINAL_NODE_WIDTH + NODE_WIDTH) % 2),
            x: finalX + NODE_WIDTH / 2 - FINAL_OF_FINAL_NODE_WIDTH / 2,
            y: 100,
          },
          data: {},
        },
      ];
    }
    return [];
  }, [nodes]);

  useEffect(() => {
    initTourInfo(Array.from({ length: 64 }, (_, i) => String(i + 1)));
  }, [initTourInfo]);

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data.type === "CONTAINER_SIZE") {
        const { width, height } = event.data;

        setSize(width, height);
      }
    };

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [setSize]);

  return (
    <div className="bg-black w-full h-full">
      <div className="p-2 flex gap-2">
        <Setting />
        <PlayersDialog />
        <RoundSelect />
        <PlayerMatchHistory />
        <GamingCommandMenu />
      </div>
      <div style={{ width, height }}>
        <ReactFlow
          colorMode="dark"
          nodeTypes={nodeTypes}
          nodes={finalNode.concat(nodes)}
          edges={edges}
          edgeTypes={edgeTypes}
          zoomOnScroll={true}
          zoomOnPinch={true}
          zoomOnDoubleClick={true}
          nodesDraggable={false}
          minZoom={0.1}
          edgesReconnectable={true}
          onlyRenderVisibleElements={true}
        >
          <MiniMap />
          <Controls />
          <Background gap={12} size={1} />
        </ReactFlow>
      </div>
    </div>
  );
}
