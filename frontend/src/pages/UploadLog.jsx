import React, { useState } from 'react'
import api from '../api/axios'
import { useNavigate } from 'react-router-dom'

export default function UploadLog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [projectName, setProjectName] = useState("");
  const [fileName, setFileName] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");

    try {
      const res = await api.post("/logs/upload", {
        title,
        projectName: projectName || "General",
        fileName: fileName || `${title || "log"}.txt`,
        content,
      });

      nav(`/logs/${res.data._id}`);
    } catch (e) {
      console.error("Upload Error:", e.response?.data || e.message);
      setErr(e.response?.data?.msg || e.message);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-3">Upload Log</h2>

      {err && <div className="text-red-600 mb-2">{err}</div>}

      <form onSubmit={submit} className="space-y-3">
        <input
          value={projectName}
          onChange={e => setProjectName(e.target.value)}
          placeholder="Project Name"
          className="w-full p-2 border rounded"
        />
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Log Title"
          className="w-full p-2 border rounded"
        />

        <input
          value={fileName}
          onChange={e => setFileName(e.target.value)}
          placeholder="File Name (example.log)"
          className="w-full p-2 border rounded"
        />

        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          rows={12}
          className="w-full p-2 border rounded"
          placeholder="Paste log content"
        />

        <button className="px-4 py-2 bg-green-600 text-white rounded">
          Upload
        </button>
      </form>
    </div>
  );
}
