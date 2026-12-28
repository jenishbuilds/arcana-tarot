import { useParams } from "react-router-dom";
import Reading from "../components/Reading.jsx";
import NotFound from "./NotFound.jsx";
import { SPREADS } from "../lib/deck.js";
import { usePageMeta } from "../lib/meta.js";

export default function ReadingPage({ credits, onSpend }) {
  const { id } = useParams();
  const spread = SPREADS.find((s) => s.id === id);
  usePageMeta(spread ? `${spread.title} | Tarot` : "Page not found", spread?.intro);
  if (!spread) return <NotFound />;
  return <Reading key={spread.id} spread={spread} credits={credits} onSpend={onSpend} />;
}
