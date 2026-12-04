import { useState } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import { startJob } from "../api/api";

/* Sends the chosen settings to the server and hands back the new job ID.
 Props: filename, color, threshold, interval, onJobStarted(jobId, cached)
 The cached flag indicates whether an existing CSV was reused.
 */
export default function ProcessButton({ filename, color, threshold, interval, onJobStarted, disabled }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleClick() {
    setSubmitting(true);
    setError("");
    try {
      const hex = color.replace(/^#/, "");
      const { jobId, cached } = await startJob(filename, hex, threshold, interval);

      // Pass the cache status back to PreviewPage along with the job ID.
      onJobStarted(jobId, cached === true);
    } catch (err) {
      setError(`Could not start processing: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Button variant="contained" onClick={handleClick} disabled={submitting || disabled}>
        Process Video with These Settings
      </Button>
      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}
    </>
  );
}