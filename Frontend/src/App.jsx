import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [rawEmails, setRawEmails] = useState(""); // raw input
  const [subject, setSubject] = useState(
    "Application for Full Stack Developer (Frontend & Backend) Role"
  );
  const [message, setMessage] = useState(`Dear Hiring Manager,

I hope you are doing well.

I am writing to express my interest in the Full Stack Developer (Frontend & Backend) position. With strong hands-on experience in React.js for frontend development and Node.js/Django for backend development, I have developed scalable and user-friendly web applications.

I have worked extensively with HTML, CSS, JavaScript, React, and modern UI practices on the frontend, along with backend technologies and database management. I am confident in my ability to contribute effectively to your development team and deliver high-quality solutions.

You can review my portfolio here:
Portfolio: https://sumit-samadhiya-portfolio.netlify.app

Contact Number: +91-8840476647

I would welcome the opportunity to discuss how my skills and experience can benefit your organization. Thank you for considering my application.

Looking forward to your response.

Best regards,
Sumit Samadhiya
+91-8840476647`);
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [totalEmails, setTotalEmails] = useState(0);
  const [response, setResponse] = useState(null);

  // Clean emails when sending
  const cleanEmails = (input) => {
    return input
      .replace(/["'\n\r]/g, " ") // remove quotes & new lines
      .split(/[\s,]+/) // split by spaces or commas
      .filter((email) => email.includes("@")) // basic check
      .join(", "); // return cleaned, comma-separated string
  };

  const handleEmailsChange = (e) => {
    setRawEmails(e.target.value); // no cleaning while typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🕑 Delay if scheduled
    if (scheduleTime) {
      const sendTime = new Date(scheduleTime).getTime();
      const now = new Date().getTime();
      const delay = sendTime - now;

      if (delay > 0) {
        alert(`Email scheduled! Will send in ${Math.round(delay / 1000)} sec`);
        setTimeout(() => sendEmails(), delay);
        return;
      }
    }

    // Else, send immediately
    sendEmails();
  };

  const sendEmails = async () => {
    setLoading(true);
    setProgress(0);
    setResponse(null);

    try {
      const cleaned = cleanEmails(rawEmails);
      const emailList = cleaned
        .split(",")
        .map((e) => e.trim())
        .filter(Boolean);

      setTotalEmails(emailList.length);

      if (emailList.length === 0) {
        setResponse({ error: "❌ Please enter valid email addresses!" });
        setLoading(false);
        return;
      }

      let results = [];
      let failedCount = 0;

      for (let i = 0; i < emailList.length; i++) {
        const formData = new FormData();
        formData.append("emails", emailList[i]);
        formData.append("subject", subject);
        formData.append("message", message);
        if (file) {
          formData.append("file", file);
        }

        try {
          const res = await axios.post("http://localhost:4000/send", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          results.push(res.data);
        } catch (err) {
          failedCount++;
          results.push({ 
            recipient: emailList[i], 
            status: "failed", 
            error: err.response?.data?.error || err.message 
          });
        }

        setProgress(i + 1);
      }

      if (failedCount === 0) {
        setResponse({ 
          success: true,
          message: `✅ All ${results.length} emails sent successfully!`,
          results 
        });
      } else {
        setResponse({ 
          success: false,
          message: `⚠️ Sent ${emailList.length - failedCount}/${emailList.length} emails (${failedCount} failed)`,
          results 
        });
      }
    } catch (err) {
      console.error(err);
      setResponse({ error: "❌ An error occurred. Please try again!" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <form className="email-form" onSubmit={handleSubmit}>
        <h2>📧 Bulk Email Sender</h2>

        <div className="form-group">
          <label>Email Addresses (paste or type multiple)</label>
          <textarea
            rows="4"
            placeholder={`test1@gmail.com\ntest2@yahoo.com\ntest3@gmail.com`}
            value={rawEmails}
            onChange={handleEmailsChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Subject</label>
          <input
            type="text"
            placeholder="Enter email subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea
            rows="8"
            placeholder="Write your email message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        <div className="form-group file-input-wrapper">
          <label>Attach PDF (Optional)</label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => {
              setFile(e.target.files[0]);
              setFileName(e.target.files[0]?.name || "");
            }}
          />
          {fileName && <small style={{ color: "#667eea", marginTop: "4px" }}>📎 {fileName}</small>}
        </div>

        <div className="form-group">
          <label>Schedule Time (Optional)</label>
          <input
            type="datetime-local"
            value={scheduleTime}
            onChange={(e) => setScheduleTime(e.target.value)}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? `⏳ Sending...` : "🚀 Send Emails"}
        </button>
      </form>

      {loading && (
        <div className="progress">
          <p>Sending... {progress} of {totalEmails} emails</p>
          <div className="progress-bar">
            <div 
              className="progress-bar-fill" 
              style={{ width: `${totalEmails > 0 ? (progress / totalEmails) * 100 : 0}%` }}
            />
          </div>
        </div>
      )}

      {response && (
        <div className={`response ${response.success ? 'success' : response.error ? 'error' : ''}`}>
          <h3>{response.message}</h3>
          {response.results && (
            <pre>
              {response.results.map((r, i) => (
                `${i + 1}. ${r.recipient || r} - ${r.status || "pending"}\n`
              )).join('')}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
