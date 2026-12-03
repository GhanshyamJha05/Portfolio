"use client";

export function ProjectArchitectureDiagram({ projectId }: { projectId: string }) {
  if (projectId === "nexus-ai") {
    return (
      <svg
        viewBox="0 0 720 260"
        role="img"
        aria-label="Nexus AI multi-agent decision flow diagram"
        className="w-full border border-[#2C2F36] bg-[#101113] p-3"
      >
        <defs>
          <marker
            id="arr-vermilion"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B" />
          </marker>
          <marker
            id="arr-ivory"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#F2F0EC" />
          </marker>
        </defs>

        <rect x="20" y="96" width="115" height="68" fill="#181A1D" stroke="#57534E" />
        <text x="77" y="124" textAnchor="middle" fill="#F2F0EC" fontSize="12" fontWeight="600">
          Next.js UI
        </text>
        <text x="77" y="144" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Real-time stream
        </text>

        <rect x="175" y="96" width="120" height="68" fill="#181A1D" stroke="#F59E0B" />
        <text x="235" y="124" textAnchor="middle" fill="#F59E0B" fontSize="12" fontWeight="600">
          FastAPI
        </text>
        <text x="235" y="144" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Async Backend
        </text>

        <rect x="345" y="24" width="142" height="52" fill="#181A1D" stroke="#9C9A95" />
        <text x="416" y="47" textAnchor="middle" fill="#F2F0EC" fontSize="11" fontWeight="600">
          Domain Agent 1
        </text>
        <text x="416" y="64" textAnchor="middle" fill="#4ADE80" fontSize="9.5">
          LangGraph + Gemini
        </text>

        <rect x="345" y="104" width="142" height="52" fill="#181A1D" stroke="#9C9A95" />
        <text x="416" y="127" textAnchor="middle" fill="#F2F0EC" fontSize="11" fontWeight="600">
          Domain Agent 2
        </text>
        <text x="416" y="144" textAnchor="middle" fill="#4ADE80" fontSize="9.5">
          LangChain Tools
        </text>

        <rect x="345" y="184" width="142" height="52" fill="#181A1D" stroke="#9C9A95" />
        <text x="416" y="207" textAnchor="middle" fill="#F2F0EC" fontSize="11" fontWeight="600">
          Domain Agent 3
        </text>
        <text x="416" y="224" textAnchor="middle" fill="#4ADE80" fontSize="9.5">
          Own Domain Lens
        </text>

        <rect x="540" y="76" width="156" height="68" fill="#181A1D" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="618" y="105" textAnchor="middle" fill="#F59E0B" fontSize="12" fontWeight="600">
          Consensus Merge
        </text>
        <text x="618" y="125" textAnchor="middle" fill="#F2F0EC" fontSize="10">
          Single Final Report
        </text>

        <rect x="540" y="176" width="156" height="58" fill="#181A1D" stroke="#57534E" />
        <text x="618" y="202" textAnchor="middle" fill="#F2F0EC" fontSize="11" fontWeight="600">
          PostgreSQL + Redis
        </text>
        <text x="618" y="220" textAnchor="middle" fill="#9C9A95" fontSize="9.5">
          State &amp; Cache Store
        </text>

        <line x1="135" y1="130" x2="173" y2="130" stroke="#F59E0B" strokeWidth="1.75" className="flow-edge-animated" markerEnd="url(#arr-vermilion)" />
        <path d="M 295 118 L 343 50" stroke="#F2F0EC" strokeWidth="1.4" fill="none" className="flow-edge-animated" markerEnd="url(#arr-ivory)" />
        <line x1="295" y1="130" x2="343" y2="130" stroke="#F2F0EC" strokeWidth="1.4" fill="none" className="flow-edge-animated" markerEnd="url(#arr-ivory)" />
        <path d="M 295 142 L 343 210" stroke="#F2F0EC" strokeWidth="1.4" fill="none" className="flow-edge-animated" markerEnd="url(#arr-ivory)" />

        <path d="M 487 50 L 538 100" stroke="#F59E0B" strokeWidth="1.5" fill="none" className="flow-edge-animated" markerEnd="url(#arr-vermilion)" />
        <line x1="487" y1="130" x2="538" y2="112" stroke="#F59E0B" strokeWidth="1.5" fill="none" className="flow-edge-animated" markerEnd="url(#arr-vermilion)" />
        <path d="M 487 210 L 538 124" stroke="#F59E0B" strokeWidth="1.5" fill="none" className="flow-edge-animated" markerEnd="url(#arr-vermilion)" />

        <line x1="618" y1="144" x2="618" y2="174" stroke="#9C9A95" strokeWidth="1.3" strokeDasharray="4 4" />
      </svg>
    );
  }

  if (projectId === "sentinel") {
    return (
      <svg
        viewBox="0 0 720 220"
        role="img"
        aria-label="Sentinel Go security scanner pipeline diagram"
        className="w-full border border-[#2C2F36] bg-[#101113] p-3"
      >
        <rect x="20" y="76" width="125" height="68" fill="#181A1D" stroke="#57534E" />
        <text x="82" y="106" textAnchor="middle" fill="#F2F0EC" fontSize="12" fontWeight="600">
          Codebase / PR
        </text>
        <text x="82" y="124" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Source &amp; Lockfiles
        </text>

        <rect x="195" y="28" width="175" height="68" fill="#181A1D" stroke="#F59E0B" />
        <text x="282" y="57" textAnchor="middle" fill="#F59E0B" fontSize="11.5" fontWeight="600">
          Secret Detector
        </text>
        <text x="282" y="76" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Regex + Shannon Entropy
        </text>

        <rect x="195" y="124" width="175" height="68" fill="#181A1D" stroke="#4ADE80" />
        <text x="282" y="153" textAnchor="middle" fill="#4ADE80" fontSize="11.5" fontWeight="600">
          Dependency Check
        </text>
        <text x="282" y="172" textAnchor="middle" fill="#9C9A95" fontSize="10">
          OSV.dev Vulnerability API
        </text>

        <rect x="420" y="76" width="130" height="68" fill="#181A1D" stroke="#57534E" />
        <text x="485" y="105" textAnchor="middle" fill="#F2F0EC" fontSize="12" fontWeight="600">
          Reporter
        </text>
        <text x="485" y="124" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Table or JSON
        </text>

        <rect x="590" y="76" width="110" height="68" fill="#181A1D" stroke="#F59E0B" />
        <text x="645" y="105" textAnchor="middle" fill="#F59E0B" fontSize="12" fontWeight="600">
          CI PR Gate
        </text>
        <text x="645" y="124" textAnchor="middle" fill="#F2F0EC" fontSize="10">
          Severity Exit
        </text>

        <path d="M 145 100 L 195 62" stroke="#F59E0B" strokeWidth="1.5" fill="none" className="flow-edge-animated" />
        <path d="M 145 120 L 195 158" stroke="#4ADE80" strokeWidth="1.5" fill="none" className="flow-edge-animated" />
        <path d="M 370 62 L 420 100" stroke="#F59E0B" strokeWidth="1.5" fill="none" className="flow-edge-animated" />
        <path d="M 370 158 L 420 120" stroke="#4ADE80" strokeWidth="1.5" fill="none" className="flow-edge-animated" />
        <line x1="550" y1="110" x2="590" y2="110" stroke="#F59E0B" strokeWidth="1.5" className="flow-edge-animated" />
      </svg>
    );
  }

  if (projectId === "munim") {
    return (
      <svg
        viewBox="0 0 720 220"
        role="img"
        aria-label="Munim local AI bill ledger architecture diagram"
        className="w-full border border-[#2C2F36] bg-[#101113] p-3"
      >
        <rect x="20" y="76" width="120" height="68" fill="#181A1D" stroke="#57534E" />
        <text x="80" y="105" textAnchor="middle" fill="#F2F0EC" fontSize="12" fontWeight="600">
          Supplier Bill
        </text>
        <text x="80" y="124" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Shop Invoice
        </text>

        <rect x="178" y="76" width="150" height="68" fill="#181A1D" stroke="#F59E0B" />
        <text x="253" y="105" textAnchor="middle" fill="#F59E0B" fontSize="11.5" fontWeight="600">
          Go + Ollama
        </text>
        <text x="253" y="124" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Gemma 3 12B (Local)
        </text>

        <rect x="366" y="76" width="140" height="68" fill="#181A1D" stroke="#4ADE80" />
        <text x="436" y="105" textAnchor="middle" fill="#4ADE80" fontSize="11.5" fontWeight="600">
          Review &amp; Ledger
        </text>
        <text x="436" y="124" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Dues &amp; Price Alerts
        </text>

        <rect x="544" y="34" width="154" height="58" fill="#181A1D" stroke="#57534E" />
        <text x="621" y="60" textAnchor="middle" fill="#F2F0EC" fontSize="11" fontWeight="600">
          QR Phone Access
        </text>
        <text x="621" y="77" textAnchor="middle" fill="#9C9A95" fontSize="9.5">
          Local Mobile View
        </text>

        <rect x="544" y="128" width="154" height="58" fill="#181A1D" stroke="#57534E" />
        <text x="621" y="154" textAnchor="middle" fill="#F2F0EC" fontSize="11" fontWeight="600">
          Hindi / EN Toggle
        </text>
        <text x="621" y="171" textAnchor="middle" fill="#9C9A95" fontSize="9.5">
          Bilingual UI
        </text>

        <line x1="140" y1="110" x2="178" y2="110" stroke="#F59E0B" strokeWidth="1.5" className="flow-edge-animated" />
        <line x1="328" y1="110" x2="366" y2="110" stroke="#4ADE80" strokeWidth="1.5" className="flow-edge-animated" />
        <path d="M 506 98 L 544 63" stroke="#F2F0EC" strokeWidth="1.4" fill="none" className="flow-edge-animated" />
        <path d="M 506 122 L 544 157" stroke="#F2F0EC" strokeWidth="1.4" fill="none" className="flow-edge-animated" />
      </svg>
    );
  }

  if (projectId === "music-cli") {
    return (
      <svg
        viewBox="0 0 720 220"
        role="img"
        aria-label="Music-Cli terminal player architecture diagram"
        className="w-full border border-[#2C2F36] bg-[#101113] p-3"
      >
        <rect x="20" y="76" width="145" height="68" fill="#181A1D" stroke="#F59E0B" />
        <text x="92" y="105" textAnchor="middle" fill="#F59E0B" fontSize="12" fontWeight="600">
          Bubble Tea TUI
        </text>
        <text x="92" y="124" textAnchor="middle" fill="#9C9A95" fontSize="10">
          12+ Genres &amp; Search
        </text>

        <rect x="215" y="28" width="165" height="68" fill="#181A1D" stroke="#57534E" />
        <text x="297" y="57" textAnchor="middle" fill="#F2F0EC" fontSize="11.5" fontWeight="600">
          Local Library
        </text>
        <text x="297" y="76" textAnchor="middle" fill="#9C9A95" fontSize="10">
          MP3 / WAV / FLAC
        </text>

        <rect x="215" y="124" width="165" height="68" fill="#181A1D" stroke="#4ADE80" />
        <text x="297" y="153" textAnchor="middle" fill="#4ADE80" fontSize="11.5" fontWeight="600">
          YouTube Stream
        </text>
        <text x="297" y="172" textAnchor="middle" fill="#9C9A95" fontSize="10">
          60s/3m Timeout · 3x Retry
        </text>

        <rect x="430" y="76" width="135" height="68" fill="#181A1D" stroke="#57534E" />
        <text x="497" y="105" textAnchor="middle" fill="#F2F0EC" fontSize="12" fontWeight="600">
          yt-dlp + ffmpeg
        </text>
        <text x="497" y="124" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Exp. Backoff Pipe
        </text>

        <rect x="600" y="76" width="102" height="68" fill="#181A1D" stroke="#F59E0B" />
        <text x="651" y="105" textAnchor="middle" fill="#F59E0B" fontSize="11" fontWeight="600">
          7-Day Cache
        </text>
        <text x="651" y="124" textAnchor="middle" fill="#9C9A95" fontSize="9.5">
          Auto Cleanup
        </text>

        <path d="M 165 98 L 215 62" stroke="#F2F0EC" strokeWidth="1.4" fill="none" className="flow-edge-animated" />
        <path d="M 165 122 L 215 158" stroke="#4ADE80" strokeWidth="1.4" fill="none" className="flow-edge-animated" />
        <path d="M 380 62 L 430 98" stroke="#F2F0EC" strokeWidth="1.4" fill="none" className="flow-edge-animated" />
        <path d="M 380 158 L 430 122" stroke="#4ADE80" strokeWidth="1.4" fill="none" className="flow-edge-animated" />
        <line x1="565" y1="110" x2="600" y2="110" stroke="#F59E0B" strokeWidth="1.4" className="flow-edge-animated" />
      </svg>
    );
  }

  if (projectId === "devtool-cli") {
    return (
      <svg
        viewBox="0 0 720 210"
        role="img"
        aria-label="DevTool CLI modular subcommand architecture diagram"
        className="w-full border border-[#2C2F36] bg-[#101113] p-3"
      >
        <rect x="24" y="71" width="150" height="68" fill="#181A1D" stroke="#F59E0B" />
        <text x="99" y="100" textAnchor="middle" fill="#F59E0B" fontSize="12" fontWeight="600">
          devtool CLI
        </text>
        <text x="99" y="119" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Go Subcommand Router
        </text>

        <rect x="245" y="22" width="190" height="46" fill="#181A1D" stroke="#57534E" />
        <text x="340" y="50" textAnchor="middle" fill="#F2F0EC" fontSize="11.5" fontWeight="600">
          File Handling Utilities
        </text>

        <rect x="245" y="82" width="190" height="46" fill="#181A1D" stroke="#4ADE80" />
        <text x="340" y="110" textAnchor="middle" fill="#4ADE80" fontSize="11.5" fontWeight="600">
          Data Processing Helpers
        </text>

        <rect x="245" y="142" width="190" height="46" fill="#181A1D" stroke="#57534E" />
        <text x="340" y="170" textAnchor="middle" fill="#F2F0EC" fontSize="11.5" fontWeight="600">
          System Utilities
        </text>

        <rect x="505" y="71" width="185" height="68" fill="#181A1D" stroke="#57534E" />
        <text x="597" y="100" textAnchor="middle" fill="#F2F0EC" fontSize="12" fontWeight="600">
          Error &amp; Log Layer
        </text>
        <text x="597" y="119" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Structured Exit &amp; Stdout
        </text>

        <path d="M 174 91 L 245 45" stroke="#F2F0EC" strokeWidth="1.4" fill="none" className="flow-edge-animated" />
        <line x1="174" y1="105" x2="245" y2="105" stroke="#4ADE80" strokeWidth="1.4" className="flow-edge-animated" />
        <path d="M 174 119 L 245 165" stroke="#F2F0EC" strokeWidth="1.4" fill="none" className="flow-edge-animated" />
        <path d="M 435 45 L 505 91" stroke="#F2F0EC" strokeWidth="1.4" fill="none" className="flow-edge-animated" />
        <line x1="435" y1="105" x2="505" y2="105" stroke="#4ADE80" strokeWidth="1.4" className="flow-edge-animated" />
        <path d="M 435 165 L 505 119" stroke="#F2F0EC" strokeWidth="1.4" fill="none" className="flow-edge-animated" />
      </svg>
    );
  }

  if (projectId === "gitlite") {
    return (
      <svg
        viewBox="0 0 720 220"
        role="img"
        aria-label="GitLite Go version control internals diagram"
        className="w-full border border-[#2C2F36] bg-[#101113] p-3"
      >
        <rect x="20" y="76" width="130" height="68" fill="#181A1D" stroke="#F59E0B" />
        <text x="85" y="105" textAnchor="middle" fill="#F59E0B" fontSize="12" fontWeight="600">
          gitlite CLI
        </text>
        <text x="85" y="124" textAnchor="middle" fill="#9C9A95" fontSize="10">
          94 Go Source Files
        </text>

        <rect x="195" y="28" width="155" height="68" fill="#181A1D" stroke="#57534E" />
        <text x="272" y="57" textAnchor="middle" fill="#F2F0EC" fontSize="11.5" fontWeight="600">
          Index &amp; Ignore
        </text>
        <text x="272" y="76" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Staging + Rules
        </text>

        <rect x="195" y="124" width="155" height="68" fill="#181A1D" stroke="#4ADE80" />
        <text x="272" y="153" textAnchor="middle" fill="#4ADE80" fontSize="11.5" fontWeight="600">
          Diff &amp; Merge
        </text>
        <text x="272" y="172" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Algorithm &amp; Conflicts
        </text>

        <rect x="395" y="76" width="155" height="68" fill="#181A1D" stroke="#F59E0B" />
        <text x="472" y="105" textAnchor="middle" fill="#F59E0B" fontSize="11.5" fontWeight="600">
          Object Store
        </text>
        <text x="472" y="124" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Commits, Blobs &amp; LFS
        </text>

        <rect x="590" y="76" width="110" height="68" fill="#181A1D" stroke="#57534E" />
        <text x="645" y="105" textAnchor="middle" fill="#F2F0EC" fontSize="11.5" fontWeight="600">
          30 Test Suites
        </text>
        <text x="645" y="124" textAnchor="middle" fill="#4ADE80" fontSize="10">
          CI Verified
        </text>

        <path d="M 150 98 L 195 62" stroke="#F2F0EC" strokeWidth="1.4" fill="none" className="flow-edge-animated" />
        <path d="M 150 122 L 195 158" stroke="#4ADE80" strokeWidth="1.4" fill="none" className="flow-edge-animated" />
        <path d="M 350 62 L 395 98" stroke="#F2F0EC" strokeWidth="1.4" fill="none" className="flow-edge-animated" />
        <path d="M 350 158 L 395 122" stroke="#4ADE80" strokeWidth="1.4" fill="none" className="flow-edge-animated" />
        <line x1="550" y1="110" x2="590" y2="110" stroke="#F59E0B" strokeWidth="1.4" className="flow-edge-animated" />
      </svg>
    );
  }

  if (projectId === "wraith") {
    return (
      <svg
        viewBox="0 0 720 210"
        role="img"
        aria-label="Wraith shell hook and local redaction pipeline diagram"
        className="w-full border border-[#2C2F36] bg-[#101113] p-3"
      >
        <rect x="20" y="71" width="135" height="68" fill="#181A1D" stroke="#57534E" />
        <text x="87" y="100" textAnchor="middle" fill="#F2F0EC" fontSize="12" fontWeight="600">
          Shell Hook
        </text>
        <text x="87" y="119" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Command + Exit Code
        </text>

        <rect x="195" y="71" width="155" height="68" fill="#181A1D" stroke="#4ADE80" />
        <text x="272" y="100" textAnchor="middle" fill="#4ADE80" fontSize="11.5" fontWeight="600">
          Redactor &amp; Guard
        </text>
        <text x="272" y="119" textAnchor="middle" fill="#9C9A95" fontSize="10">
          Sanitize + Budget Check
        </text>

        <rect x="390" y="71" width="140" height="68" fill="#181A1D" stroke="#F59E0B" />
        <text x="460" y="100" textAnchor="middle" fill="#F59E0B" fontSize="11.5" fontWeight="600">
          Local Ollama
        </text>
        <text x="460" y="119" textAnchor="middle" fill="#9C9A95" fontSize="10">
          On-Device Inference
        </text>

        <rect x="570" y="71" width="130" height="68" fill="#181A1D" stroke="#57534E" />
        <text x="635" y="100" textAnchor="middle" fill="#F2F0EC" fontSize="11.5" fontWeight="600">
          Terminal Output
        </text>
        <text x="635" y="119" textAnchor="middle" fill="#9C9A95" fontSize="10">
          12 Test Suites
        </text>

        <line x1="155" y1="105" x2="195" y2="105" stroke="#4ADE80" strokeWidth="1.5" className="flow-edge-animated" />
        <line x1="350" y1="105" x2="390" y2="105" stroke="#F59E0B" strokeWidth="1.5" className="flow-edge-animated" />
        <line x1="530" y1="105" x2="570" y2="105" stroke="#F2F0EC" strokeWidth="1.5" className="flow-edge-animated" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 720 210"
      role="img"
      aria-label="Aalsi WhatsApp chat to ICS calendar pipeline diagram"
      className="w-full border border-[#2C2F36] bg-[#101113] p-3"
    >
      <rect x="20" y="71" width="135" height="68" fill="#181A1D" stroke="#57534E" />
      <text x="87" y="100" textAnchor="middle" fill="#F2F0EC" fontSize="12" fontWeight="600">
        Chat Export
      </text>
      <text x="87" y="119" textAnchor="middle" fill="#9C9A95" fontSize="10">
        WhatsApp Text
      </text>

      <rect x="195" y="71" width="145" height="68" fill="#181A1D" stroke="#4ADE80" />
      <text x="267" y="100" textAnchor="middle" fill="#4ADE80" fontSize="11.5" fontWeight="600">
        Parser &amp; Prefilter
      </text>
      <text x="267" y="119" textAnchor="middle" fill="#9C9A95" fontSize="10">
        Noise Reduction
      </text>

      <rect x="380" y="71" width="150" height="68" fill="#181A1D" stroke="#F59E0B" />
      <text x="455" y="100" textAnchor="middle" fill="#F59E0B" fontSize="11.5" fontWeight="600">
        Deadline Resolver
      </text>
      <text x="455" y="119" textAnchor="middle" fill="#9C9A95" fontSize="10">
        Extractor + Eval Harness
      </text>

      <rect x="570" y="71" width="130" height="68" fill="#181A1D" stroke="#57534E" />
      <text x="635" y="100" textAnchor="middle" fill="#F2F0EC" fontSize="11.5" fontWeight="600">
        Digest + .ics
      </text>
      <text x="635" y="119" textAnchor="middle" fill="#9C9A95" fontSize="10">
        15 Test Suites
      </text>

      <line x1="155" y1="105" x2="195" y2="105" stroke="#4ADE80" strokeWidth="1.5" className="flow-edge-animated" />
      <line x1="340" y1="105" x2="380" y2="105" stroke="#F59E0B" strokeWidth="1.5" className="flow-edge-animated" />
      <line x1="530" y1="105" x2="570" y2="105" stroke="#F2F0EC" strokeWidth="1.5" className="flow-edge-animated" />
    </svg>
  );
}
