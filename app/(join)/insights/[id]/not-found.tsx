import { InsightNotice } from "@/components/Insights/InsightNotice";

// The same words for a story that was withdrawn and one that never was.
export default function InsightNotFound() {
  return (
    <InsightNotice
      title="This story isn’t available"
      text="It may have been taken down. You can find other health stories in the Kaizen Health app."
    />
  );
}
