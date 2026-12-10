"use client";

import { useRef, useState } from "react";

export default function CandidateProfileForm() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");

  return (
    <form className="candidate-profile-form" onSubmit={(event) => event.preventDefault()}>
      <label className="candidate-profile-field">
        <span className="candidate-profile-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="3.25" /><path d="M5.5 20v-1.6a6.5 6.5 0 0 1 13 0V20z" /></svg>
        </span>
        <span className="candidate-profile-input"><span>Name</span><input name="name" type="text" autoComplete="name" placeholder="Your full name" required /></span>
      </label>
      <label className="candidate-profile-field">
        <span className="candidate-profile-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M7.1 3.8h2.2l1.3 4.1-1.8 1.7a15 15 0 0 0 5.6 5.6l1.7-1.8 4.1 1.3v2.2a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 5.1 6a2 2 0 0 1 2-2.2Z" /></svg>
        </span>
        <span className="candidate-profile-input"><span>Mobile Number</span><input name="mobile" type="tel" autoComplete="tel" inputMode="tel" placeholder="Your mobile number" required /></span>
      </label>
      <input ref={fileRef} className="candidate-resume-file" type="file" name="resume" aria-label="Choose your resume file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(event) => setFileName(event.currentTarget.files?.[0]?.name ?? "")} />
      <button className="candidate-upload-button" type="button" onClick={() => fileRef.current?.click()}>
        <span>Upload Your Resume</span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 15.5v3A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-3" /></svg>
      </button>
      <p className="candidate-resume-status" aria-live="polite">{fileName ? `Selected: ${fileName}` : "PDF or Word document · Your resume will be selected on this device."}</p>
    </form>
  );
}
