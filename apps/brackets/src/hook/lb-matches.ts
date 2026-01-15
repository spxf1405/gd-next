import "@xyflow/react/dist/style.css";
import { useMemo } from "react";
import { usePlayers } from "./players";

const NODE_WIDTH = 450;
const NODE_HEIGHT = 72;
const NODE_VERTICAL_SPACING = 50;

const ROUND_WIDTH = (NODE_WIDTH * 3) / 2;
const MATCH_HEIGHT = 2 * (NODE_HEIGHT * 2 + NODE_VERTICAL_SPACING);

const Y_REDUCE_FACTOR = 1; // round sau sẽ không gom Y lại

function calPlayersInLoserRound(players: number, r: number) {
  return players / Math.pow(2, Math.ceil(r / 2));
}

const createMatch = (
  round: number,
  matchIndex: number,
  matchesInRound: number,
  position: any
) => {
  const half = matchesInRound / 2;
  const player1 = "";
  const player2 = "";

  const loser = getWBSourceMatches(round, matchIndex);

  console.log("getWBSourceMatches", loser);

  return {
    id: `LB-R${round}-M${matchIndex}`,
    round,
    matchIndex,
    side: matchIndex < half ? "left" : "right",
    players: [player1, player2],
    winner: null,
    isSkipped: false,
    isAutoWin: false,
    displayOrder: null,
    position,
    data: {
      previousLoseMatch: "",
      label: round,
    },
  };
};

function getWBSourceMatches(lbRound: number, lbMatchIndex: number) {
  if (lbRound % 2 === 0) {
    return null
  }

  const wbRound = Math.ceil(lbRound / 2)
  const wbMatchIndex1 = lbMatchIndex * 2
  const wbMatchIndex2 = lbMatchIndex * 2 + 1

  return {
    round: wbRound,
    matchIndex1: wbMatchIndex1,
    matchIndex2: wbMatchIndex2
  }
}

export const useCreateLBMap = () => {
  const { wbPlayers, lbTotalRounds } = usePlayers();

  const { nodes, edges } = useMemo(() => {
    const matches = [];

    for (let round = 1; round <= lbTotalRounds; round++) {
      const playersInRound = calPlayersInLoserRound(wbPlayers.length, round);
      console.log("round", round, playersInRound);
      const matchesInRound = playersInRound / 2;

      for (let match = 0; match < matchesInRound; match++) {
        const position = {
          x: round * ROUND_WIDTH,
          y: (match + 1) * MATCH_HEIGHT,
        };
        if (round === 1 || round === 2) {
          matches.push(createMatch(round, match, playersInRound, position));
          continue;
        }
        matches.push(
          createMatch(round, match, playersInRound, position ?? { x: 0, y: 0 })
        );
      }
    }

    for (let round = 3; round <= lbTotalRounds; round++) {
      const currentRoundMatches = matches.filter((n) => n.round === round);
      const scale = Y_REDUCE_FACTOR ** (round - 1);

      currentRoundMatches.forEach((match) => {
        const prevRound = round - 2;
        const m1 = match.matchIndex * 2;
        const m2 = match.matchIndex * 2 + 1;

        const prev1 = matches.find(
          (n) => n.round === prevRound && n.matchIndex === m1
        );
        const prev2 = matches.find(
          (n) => n.round === prevRound && n.matchIndex === m2
        );

        let baseY;
        if (prev1 && prev2) {
          baseY = (prev1.position.y + prev2.position.y) / 2;
        } else if (prev1) {
          baseY = prev1.position.y;
        } else if (prev2) {
          baseY = prev2.position.y;
        } else {
          baseY = match.matchIndex * NODE_VERTICAL_SPACING;
        }

        match.position.y = baseY * scale;
      });
    }

    console.log("matches", matches);

    const nodes = matches.map((match) => {
      return [
        {
          data: {
            match,
            label: match.players[0],
          },
          id: `${match.id}-1`,
          type: "custom",
          position: {
            x: match.position.x,
            y: match.position.y + 4000,
          },
        },
        {
          data: {
            match,
            label: match.players[1],
          },
          id: `${match.id}-2`,
          type: "custom",
          position: {
            x: match.position.x,
            y: match.position.y + NODE_HEIGHT + NODE_VERTICAL_SPACING + 4000,
          },
        },
      ];
    });

    console.log("nodes.flat()", nodes.flat());

    return { nodes: nodes.flat(), edges: [] };
  }, [wbPlayers, lbTotalRounds]);

  return { nodes, edges };
};
