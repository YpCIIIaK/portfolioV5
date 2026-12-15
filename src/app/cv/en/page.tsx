import { Resume } from "../Resume";
import { enSummary } from "../english";

export const metadata = { title: "Vladimir — Frontend Engineer", description: enSummary };

export default function EnglishCvPage() {
  return <Resume en />;
}
