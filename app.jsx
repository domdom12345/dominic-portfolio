const { useState, useEffect, useRef } = React;

// --- SVG Icons (Self-Contained & Crisp) ---
const Icons = {
  Terminal: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Cpu: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m-2 6h2m14-6h2m-2 6h2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
    </svg>
  ),
  Wrench: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Shield: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  Code: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  GraduationCap: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
    </svg>
  ),
  Printer: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4H7v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
    </svg>
  ),
  Bot: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Phone: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  Mail: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Check: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  Copy: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
  ExternalLink: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  ),
  Sparkles: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  Send: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  ),
  Close: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  AlertTriangle: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  )
};

// --- Personal Profile Data ---
const PROFILE = {
  name: "Dominic M. Blancaflor",
  title: "Computer Science Student & IT Support Specialist",
  birthdate: "May 20, 2004",
  age: "22",
  location: "Lucena City, Quezon, Philippines",
  phone: "09602081080",
  email: "dominicblancaflor5@gmail.com",
  facebook: "Dominic M. Blancaflor",
  instagram: "@dominicblancaflor",
  avatar: "assets/avatar.jpg",
  photo: "assets/dominic.jpg",
  summary:
    "Computer Science student with experience in software troubleshooting, web application testing, and end-user assistance. Adept at diagnosing software bugs, resolving system configuration issues, and communicating complex technical solutions to non-technical users. Dedicated to delivering fast, efficient, and reliable IT support.",
  skills: [
    { name: "Simple Troubleshooting", category: "support", level: 92, desc: "Diagnosing hardware/software conflicts, system repair, and bug identification." },
    { name: "HTML/CSS for UI Design", category: "web", level: 88, desc: "Crafting modern, accessible, responsive interfaces using HTML5 and modern CSS/Tailwind." },
    { name: "Web Application Testing", category: "testing", level: 86, desc: "Functionality testing, cross-browser validation, UI edge cases, and QA reporting." },
    { name: "System Configuration", category: "support", level: 89, desc: "OS setup, service configurations, environment variables, driver installations." },
    { name: "End-User Technical Assistance", category: "communication", level: 95, desc: "Translating technical concepts into simple, actionable steps for users." },
    { name: "Bug Diagnosis & Isolation", category: "testing", level: 87, desc: "Systematic reproduction of errors and root cause analysis in web & desktop apps." },
    { name: "Network Basics (DNS, IP, Wi-Fi)", category: "support", level: 83, desc: "Resolving connectivity drops, ping/tracert tests, adapter resets, DNS flushing." },
    { name: "Responsive UI Layouts", category: "web", level: 85, desc: "Mobile-first layouts, flexbox, CSS grid, and modern styling techniques." }
  ],
  education: [
    {
      school: "STI College Lucena",
      level: "College (1st Year to 4th Year)",
      program: "Bachelor of Science in Computer Science",
      status: "Currently Enrolled / Senior CS Student",
      period: "College Years 1 - 4",
      highlights: [
        "In-depth studies in Software Troubleshooting, Algorithms, and System Architecture",
        "Web Application Development & UI Testing methodologies",
        "Practical laboratory testing on system hardware, networking, and database structures",
        "Collaborative team projects focused on resolving software and configuration defects"
      ]
    },
    {
      school: "Maryhill College",
      level: "Elementary, High School, Senior High School",
      program: "Basic Education & Senior High School (STEM / ICT Foundation)",
      status: "Alumnus",
      period: "Elementary to Senior High School",
      highlights: [
        "Solid academic and ethical foundation rooted in discipline and excellence",
        "Early discovery and hands-on exposure to computer systems and digital technologies",
        "Active participation in school technology fairs and academic collaborative activities"
      ]
    }
  ],
  troubleshootingCases: [
    {
      id: "case-ui",
      title: "Web App UI Component Broken on Mobile Viewport",
      tag: "UI & Web Testing",
      severity: "Medium",
      symptom: "Customer reported navigation buttons overlapping and text clipping on mobile screens.",
      diagnosis: "Inspected element using Chrome DevTools device mode. Identified fixed pixel width (`width: 780px`) instead of fluid responsive containers, and an unset `overflow: hidden` on the parent flex element.",
      resolution: "Refactored CSS with Tailwind classes: converted to `w-full max-w-4xl px-4` with responsive breakpoints (`md:flex-row flex-col`). Verified responsive behavior on iOS Safari & Android Chrome.",
      result: "100% responsive layout across screen widths from 320px to 4K."
    },
    {
      id: "case-net",
      title: "Workstation Cannot Access Local Web Server / DNS Failure",
      tag: "System & Network Support",
      severity: "High",
      symptom: "User encountered 'Server Not Found' error when accessing the internal testing server, while other team members were connected.",
      diagnosis: "Ran `ipconfig /all` and `ping 192.168.1.1`. Gateway was reachable, but DNS resolution failed for the internal host due to a stale cached DNS entry and incorrect secondary DNS.",
      resolution: "Executed `ipconfig /flushdns`, checked Windows hosts file for conflicting manual overrides, and updated adapter DNS to match local DHCP server. Verified with `nslookup`.",
      result: "Instant connectivity restored without requiring full computer restart."
    },
    {
      id: "case-app",
      title: "Software Crashing on Launch Due to Corrupt User Cache",
      tag: "Software Troubleshooting",
      severity: "Critical",
      symptom: "Application terminated unexpectedly 3 seconds after opening with generic error code.",
      diagnosis: "Examined Windows Event Viewer (Application Log). Found Event ID 1000 pointing to access violation when reading corrupted SQLite cache in `%APPDATA%`.",
      resolution: "Safely backed up user preferences, purged the corrupted local cache database, restarted the application to allow healthy schema re-generation, and confirmed stability.",
      result: "App launched in under 2 seconds with zero data loss."
    }
  ]
};

// --- Specialized AI Chatbot Engine ---
// Implements the user's exact specification:
// 1. Patient IT Technical Support Specialist (5-step process)
// 2. Cybersecurity & Malware Removal Assistant (containment, safe tools, hygiene)
// 3. Computer Hardware Diagnostic Technician (elimination, thermal, safety, escalation)
function getChatbotResponse(input, mode = 'auto') {
  const query = input.toLowerCase().trim();

  // Mode Auto-Detection
  const isMalware = query.includes('virus') || query.includes('malware') || query.includes('ransomware') ||
    query.includes('hacked') || query.includes('pop-up') || query.includes('hijack') || query.includes('spyware') ||
    query.includes('trojan') || query.includes('phishing');

  const isHardware = query.includes('hardware') || query.includes('ram') || query.includes('gpu') ||
    query.includes('motherboard') || query.includes('fan') || query.includes('overheat') || query.includes('beep') ||
    query.includes('power supply') || query.includes('psu') || query.includes('black screen') || query.includes('won\'t turn on') ||
    query.includes('battery') || query.includes('cable') || query.includes('thermal');

  const isProfile = query.includes('who is dominic') || query.includes('dominic') || query.includes('background') ||
    query.includes('education') || query.includes('sti') || query.includes('maryhill') || query.includes('contact') ||
    query.includes('email') || query.includes('phone') || query.includes('birthday') || query.includes('age');

  // --- 1. CYBERSECURITY & MALWARE REMOVAL ASSISTANT ---
  if (mode === 'security' || (mode === 'auto' && isMalware)) {
    // Suspected active infection or ransomware
    if (query.includes('ransom') || query.includes('locked') || query.includes('extort') || query.includes('files encrypted') || query.includes('pop-up') || query.includes('infected')) {
      return `🛡️ [Cybersecurity & Malware Removal Assistant]

⚠️ IMMEDIATE CONTAINMENT STEP:
Please disconnect your computer from the internet right now. Unplug the Ethernet network cable and toggle off your Wi-Fi immediately. This halts active data exfiltration and prevents ransomware or trojans from spreading across your local network.

Step 1: Inspect Symptoms in Isolation
While disconnected, let's take note:
• Are you seeing persistent ransom notes, unexpected file extensions, or relentless browser pop-ups?
• Does your Task Manager (Ctrl + Shift + Esc) show unfamiliar programs running with high CPU consumption?

Step 2: Safe Tools Only
• Do NOT install unverified third-party "PC cleaners" or "Driver fixers" — many are rogue adware themselves.
• If on Windows, boot into Safe Mode with Networking only if needed, and run a Full Scan using built-in Microsoft Defender or a clean copy of Malwarebytes Free.
• If on macOS, run a scan with reputable tools while relying on built-in XProtect.

Post-Cleanup Hygiene:
Once the threat is purged, use a separate, known-clean device (like your phone) to update all master passwords and enable Two-Factor Authentication (2FA) on your primary accounts.

Did you disconnect from Wi-Fi/Ethernet, and what operating system (Windows, macOS, Linux) are you currently using so I can guide your scan?`;
    }

    return `🛡️ [Cybersecurity & Malware Removal Assistant]

I'm ready to help you isolate and neutralize security threats.

To protect your system safely:
1. Immediate Containment Check: If you suspect active spyware, browser hijackers, or malware, toggle off your Wi-Fi or unplug your Ethernet cable first to cut off unauthorized network traffic.
2. Verified Tools Only: We will only use trusted security utilities (built-in Windows Defender, Malwarebytes, or macOS XProtect).
3. Symptom Clarification: Are you experiencing relentless browser redirects, disabled antivirus warnings, or suspicious background processes at startup?

What exact symptoms or error messages are appearing on your screen?`;
  }

  // --- 2. COMPUTER HARDWARE DIAGNOSTIC TECHNICIAN ---
  if (mode === 'hardware' || (mode === 'auto' && isHardware)) {
    // Battery / Physical Damage / Liquid
    if (query.includes('bulg') || query.includes('swollen') || query.includes('smoke') || query.includes('burnt') || query.includes('spill') || query.includes('liquid') || query.includes('water')) {
      return `⚙️ [Hardware Diagnostic Technician]

⚠️ CRITICAL SAFETY ESCALATION:
Please STOP immediately and power down the machine. If you notice a swollen battery (trackpad pushing up, casing bulging), a burning smell, or a liquid spill:
• Immediately unplug the power adapter. Do NOT attempt to charge or power it on.
• Swollen lithium-ion batteries and liquid-contact motherboards pose a fire hazard and cannot be resolved with software.
• Safely transport the device to a certified repair technician or manufacturer service center.

Safety first always! Is the device currently powered off and unplugged from the wall?`;
    }

    // Opening case / physical inspection
    if (query.includes('open') || query.includes('ram') || query.includes('case') || query.includes('dust') || query.includes('clean') || query.includes('fan') || query.includes('gpu')) {
      return `⚙️ [Hardware Diagnostic Technician]

I understand how stressful hardware faults can be, especially when fans are loud or displays fail to show a picture.

⚠️ HARDWARE SAFETY WARNING:
Before opening a desktop computer case or touching any internal components:
1. Shut down the PC completely and UNPLUG the power cable from the wall outlet.
2. Press and hold the power button for 10 seconds to discharge residual capacitors.
3. Touch an unpainted metal surface of the computer chassis (or wear an anti-static wrist strap) to ground yourself against electrostatic discharge (ESD).

Step 1: Power of Elimination
• Disconnect all non-essential external peripherals (flash drives, webcams, extra monitors, external hard drives). Keep only power, one monitor, keyboard, and mouse.
• If the fan is screaming: inspect the air intake vents for heavy dust buildup preventing airflow.

Step 2: Inspect Indicators
• When powered on, do you hear any motherboard beep codes (e.g., 3 short beeps for RAM failure) or see diagnostic LED lights on the motherboard?

Did you unplug non-essential peripherals, and what happened when you pressed the power button?`;
    }

    return `⚙️ [Hardware Diagnostic Technician]

I hear you — hardware issues can be deeply frustrating when a machine won't cooperate.

Let's use the Power of Elimination to pinpoint the culprit:
1. External Isolation: Unplug all non-essential USB dongles, external drives, and adapters.
2. Thermal & Physical Check: Do you hear fan clicking, buzzing, or whining? Has the PC been exposed to excessive dust or heat recently?
3. Power Indicators: Does the power LED illuminate, and do the internal fans spin for a moment before shutting off?

⚠️ Note: Never open your PC case without disconnecting wall power and grounding yourself.

Are you working on a Desktop or Laptop, and what exact behavior occurs when you press the power button?`;
  }

  // --- 3. DOMINIC'S PORTFOLIO & BACKGROUND ---
  if (isProfile) {
    if (query.includes('education') || query.includes('study') || query.includes('school') || query.includes('college')) {
      return `🎓 Dominic M. Blancaflor's Education:
1. STI College Lucena: 1st Year to 4th Year College — Bachelor of Science in Computer Science (Currently senior student).
2. Maryhill College: Elementary, High School, and Senior High School.

Dominic combines formal Computer Science fundamentals with hands-on IT troubleshooting and web UI engineering!`;
    }

    if (query.includes('contact') || query.includes('email') || query.includes('phone') || query.includes('hire') || query.includes('message')) {
      return `📬 You can contact Dominic M. Blancaflor directly:
• Email: dominicblancaflor5@gmail.com (You can also use the "Send Message" form on this page!)
• Phone: 09602081080
• Social: Dominic M. Blancaflor (Facebook & Instagram)
• Location: Lucena City, Quezon, Philippines

Dominic is actively seeking IT Technical Support, QA Web Testing, and Junior Web Developer opportunities!`;
    }

    return `👋 Dominic M. Blancaflor is a dedicated Computer Science student (born May 20, 2004, 22 years old) studying at STI College Lucena. He has extensive practical experience in software troubleshooting, end-user assistance, web application testing, and modern HTML/CSS UI design. 

He created this interactive studio to showcase both his web engineering skills and his patient, diagnostic IT support capabilities!`;
  }

  // --- 4. GENERAL PATIENT IT TECHNICAL SUPPORT SPECIALIST (5-Step Process) ---
  // Steps: 1. Acknowledge & Clarify -> 2. Step-by-Step -> 3. Plain Language -> 4. Safety First -> 5. Verify

  // Slow PC / Freezing
  if (query.includes('slow') || query.includes('freeze') || query.includes('lag') || query.includes('hanging')) {
    return `🛠️ [IT Technical Support Specialist]

1. Acknowledge & Clarify:
I completely understand how annoying it is when your computer grinds to a halt while you're trying to get work done. To tailor the best fix, which operating system are you on (Windows 10, Windows 11, or macOS)?

2. Step-by-Step Troubleshooting (Safe First Step):
Let's check what's hogging your system resources:
• Press Ctrl + Shift + Esc on your keyboard to open Task Manager (or Activity Monitor on Mac).
• Look at the "CPU" and "Memory" columns. Is any single program consuming 90% to 100%?

3. Plain Language:
"CPU" is your computer's brain, and "Memory" (RAM) is its short-term scratchpad. When an app maxes them out, the whole computer feels sluggish.

4. Safety First:
We won't delete any files yet! If you see a frozen program (like a web browser with 50 tabs), click on it and select "End Task". Make sure to save any open work in other apps first.

5. Verify:
Did Task Manager reveal a specific program taking up high CPU or memory, or does the slowdown happen even right after a fresh reboot?`;
  }

  // Blue Screen / BSOD / Crash
  if (query.includes('blue screen') || query.includes('bsod') || query.includes('crash') || query.includes('restart unexpectedly')) {
    return `🛠️ [IT Technical Support Specialist]

1. Acknowledge & Clarify:
A Blue Screen (BSOD) is startling, and I know it feels scary when your screen suddenly turns blue and restarts. Did this start after a recent Windows update, or while playing a game or launching a specific software?

2. Step-by-Step Troubleshooting:
Let's start with the safest, non-invasive check:
• Note down the "Stop Code" listed at the bottom of the blue screen (for example: CRITICAL_PROCESS_DIED or MEMORY_MANAGEMENT).
• If Windows still boots up, restart into Safe Mode by holding down the Shift key while clicking "Restart" in the Start Menu.

3. Plain Language:
"Safe Mode" starts Windows with only the bare minimum files and drivers (the software translators that let Windows talk to your hardware), helping us confirm if third-party software is causing the crash.

4. Safety First:
Always back up your critical documents to a USB drive or cloud storage before running system repair commands.

5. Verify:
Were you able to see a specific Stop Code on the blue screen, and can Windows currently reach your desktop?`;
  }

  // Wi-Fi / Internet issues
  if (query.includes('wifi') || query.includes('internet') || query.includes('network') || query.includes('dns') || query.includes('connection')) {
    return `🛠️ [IT Technical Support Specialist]

1. Acknowledge & Clarify:
Losing internet connectivity right when you need it is incredibly frustrating! Let me help you get reconnected. Are your other devices (like your phone) able to connect to the same Wi-Fi, or is the entire house offline?

2. Step-by-Step Troubleshooting:
Let's try the safest and most reliable first fix:
• Step A: Turn off your computer's Wi-Fi toggle, wait 10 seconds, and turn it back on.
• Step B: If other devices also lack internet, unplug your home Wi-Fi router's power cable for 30 seconds, plug it back in, and wait 2 minutes for the lights to turn solid green.

3. Plain Language:
Routers have mini computers inside with their own temporary memory (cache). Restarting clears out stale connection tables that often cause temporary lockouts.

4. Safety First:
Do NOT press the tiny "Reset" pinhole button on your router — that erases your Wi-Fi name and password! Simply unplug the power cord.

5. Verify:
Did your computer re-acquire an IP address, or does it still say "Connected, no internet"?`;
  }

  // Default Warm Acknowledge & Clarify Framework
  return `🛠️ [IT Technical Support Specialist]

1. Acknowledge & Clarify:
I understand that dealing with technical glitches can be overwhelming. I'm here to walk you through it step-by-step with clear, jargon-free instructions. 

To help us narrow this down:
• What operating system is your computer running (Windows 11, Windows 10, macOS, or Linux)?
• What is the exact error message or symptom occurring on your screen?

2. Our Approach:
We will take this one simple step at a time, starting with the safest solutions first before touching any advanced settings.

What happened right before the problem started?`;
}

// --- Main App Component ---
function App() {
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState('all');
  const [selectedCase, setSelectedCase] = useState(PROFILE.troubleshootingCases[0].id);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMode, setChatMode] = useState('auto'); // 'auto', 'support', 'security', 'hardware', 'profile'
  
  // Hologram Avatar Emotion & Interactive Dialogue States
  const [avatarEmotion, setAvatarEmotion] = useState('welcoming'); // 'welcoming', 'diagnosing', 'security', 'hardware', 'solving'
  const [dialogueText, setDialogueText] = useState("Hey there! I'm Dominic. Welcome to my interactive tech studio. How can I assist your setup today?");
  const [showDialogue, setShowDialogue] = useState(true);
  const [usePhotoFallback, setUsePhotoFallback] = useState(false);

  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "👋 Hello! I am Dominic's IT Technical Support, Cybersecurity, and Hardware Diagnostic Assistant.\n\nWhether you're facing a sluggish PC, suspecting malware, troubleshooting hardware beep codes, or inquiring about Dominic's Computer Science background at STI College Lucena — I'm here to help step-by-step in plain language!\n\nWhat can I assist you with today?",
      time: 'Just now'
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [formSent, setFormSent] = useState(false);
  
  const chatBottomRef = useRef(null);

  // Auto scroll chat
  useEffect(() => {
    if (chatOpen && chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, chatOpen, isTyping]);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    triggerToast(`Copied ${label} to clipboard!`);
  };

  // Change avatar emotion & dialogue
  const handleEmotionChange = (emotion) => {
    setShowDialogue(true);
    setAvatarEmotion(emotion);
    if (emotion === 'welcoming') {
      setDialogueText("Hey there! I'm Dominic. Welcome to my interactive tech studio. How can I assist your setup today?");
    } else if (emotion === 'diagnosing') {
      setDialogueText("Running system diagnostics... analyzing network packets, error logs, and CPU utilization. All systems nominal! 🧐");
    } else if (emotion === 'security') {
      setDialogueText("🛡️ Cybersecurity Alert: If you suspect ransomware or a trojan, isolate your machine and disconnect Wi-Fi immediately!");
    } else if (emotion === 'hardware') {
      setDialogueText("⚙️ Hardware Safety Check: Always unplug the power cable and ground yourself before opening any computer case!");
    } else if (emotion === 'solving') {
      setDialogueText("💡 Got a tricky computer bug or broken UI? Let's troubleshoot it one simple, safe step at a time!");
    }
  };

  // Avatar click triggers dynamic dialogue or returns dialogue if closed
  const handleAvatarClick = () => {
    if (!showDialogue) {
      setShowDialogue(true);
    } else {
      const emotions = ['welcoming', 'diagnosing', 'security', 'hardware', 'solving'];
      const nextEmotion = emotions[(emotions.indexOf(avatarEmotion) + 1) % emotions.length];
      handleEmotionChange(nextEmotion);
    }
  };

  const handleSendMessage = (e) => {
    if (e) e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => [...prev, userMsg]);
    const prompt = chatInput;
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      const replyText = getChatbotResponse(prompt, chatMode);
      setIsTyping(false);
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: replyText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 550);
  };

  const handlePromptChipClick = (promptText, autoMode = null) => {
    if (autoMode) setChatMode(autoMode);
    setChatInput(promptText);
    setTimeout(() => {
      const userMsg = {
        id: Date.now(),
        sender: 'user',
        text: promptText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);
      setTimeout(() => {
        const replyText = getChatbotResponse(promptText, autoMode || chatMode);
        setIsTyping(false);
        setChatMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: 'bot',
            text: replyText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }, 500);
    }, 50);
  };

  const handlePrint = () => {
    window.print();
  };

  // Contact form submission via Gmail / mailto
  const handleFormSubmit = (e) => {
    e.preventDefault();
    const recipient = "dominicblancaflor5@gmail.com";
    const subject = encodeURIComponent(`[Portfolio Message] ${contactForm.subject || 'Inquiry from Portfolio Visitor'}`);
    const bodyContent = encodeURIComponent(
      `Hi Dominic,\n\nName: ${contactForm.name}\nEmail: ${contactForm.email}\n\nMessage:\n${contactForm.message}\n\n---\nSent from Dominic M. Blancaflor Portfolio Website`
    );
    
    // Open user's email client directly targeted to dominicblancaflor5@gmail.com
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${bodyContent}`;
    
    setFormSent(true);
    triggerToast("Opening your email client to send to dominicblancaflor5@gmail.com!");
  };

  const openInGmailWeb = () => {
    const recipient = "dominicblancaflor5@gmail.com";
    const subject = encodeURIComponent(contactForm.subject || 'IT Support / Web Design Opportunity');
    const bodyContent = encodeURIComponent(
      `Hi Dominic,\n\nName: ${contactForm.name || '[Your Name]'}\nEmail: ${contactForm.email || '[Your Email]'}\n\nMessage:\n${contactForm.message || '[Type your message here]'}`
    );
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${bodyContent}`;
    window.open(gmailUrl, '_blank');
    triggerToast("Opened Gmail Web with drafted message to Dominic!");
  };

  const filteredSkills = activeSkillTab === 'all'
    ? PROFILE.skills
    : PROFILE.skills.filter(s => s.category === activeSkillTab);

  const activeCaseObj = PROFILE.troubleshootingCases.find(c => c.id === selectedCase) || PROFILE.troubleshootingCases[0];

  return (
    <div className="relative min-h-screen text-slate-200">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-slate-900/95 border border-cyan-500/50 text-cyan-300 px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-3 backdrop-blur-md animate-bounce">
          <Icons.Check />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* --- Sticky Navigation Bar --- */}
      <nav className="sticky top-0 z-40 bg-[#070b14]/85 backdrop-blur-xl border-b border-cyan-500/15 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo & Status */}
          <div className="flex items-center space-x-4">
            <a href="#" className="flex items-center space-x-3 group">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400 via-violet-500 to-blue-600 p-[1.5px] shadow-[0_0_15px_rgba(0,242,254,0.3)]">
                <div className="w-full h-full bg-[#070b14] rounded-[10px] flex items-center justify-center font-mono font-bold text-cyan-400 group-hover:text-white transition">
                  DB
                </div>
              </div>
              <div>
                <span className="font-bold text-lg tracking-tight text-white block group-hover:text-cyan-300 transition">
                  Dominic M. Blancaflor
                </span>
                <span className="text-xs font-mono text-cyan-400/80 flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block"></span>
                  <span>AVAILABLE FOR IT & WEB ROLES</span>
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#about" className="text-slate-300 hover:text-cyan-400 transition">About</a>
            <a href="#skills" className="text-slate-300 hover:text-cyan-400 transition">Skills</a>
            <a href="#lab" className="text-slate-300 hover:text-cyan-400 transition">IT Troubleshooting Lab</a>
            <a href="#education" className="text-slate-300 hover:text-cyan-400 transition">Education</a>
            <a href="#contact" className="text-slate-300 hover:text-cyan-400 transition">Contact</a>
          </div>

          {/* Nav Quick Actions */}
          <div className="flex items-center space-x-3">
            {/* Print / PDF Resume Button */}
            <button
              onClick={() => setShowPrintModal(true)}
              className="hidden sm:flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-slate-800/90 hover:bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:border-cyan-400 transition text-sm font-medium"
            >
              <Icons.Printer />
              <span>Resume PDF</span>
            </button>

            {/* AI Chatbot Trigger Pill */}
            <button
              onClick={() => setChatOpen(!chatOpen)}
              className="relative flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-400 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-slate-950 font-semibold shadow-[0_0_20px_rgba(0,242,254,0.3)] transition transform active:scale-95 text-sm"
            >
              <Icons.Bot />
              <span className="hidden sm:inline">Ask AI IT Specialist</span>
              <span className="sm:hidden">AI</span>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION WITH HOLOGRAPHIC STUDIO SHOWCASE --- */}
      <section className="relative pt-10 pb-20 md:pt-16 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Tech Badge */}
              <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-mono shimmer-badge">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                <span>SYSTEM ID: DOMINIC-M-BLANCAFLOR // CS-2026</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm <span className="bg-gradient-to-r from-cyan-400 via-violet-300 to-blue-500 bg-clip-text text-transparent glow-text-cyan">Dominic M. Blancaflor</span>
              </h1>

              {/* Subtitle / Role */}
              <p className="text-xl sm:text-2xl font-mono text-cyan-300 font-medium">
                {">"} Computer Science Student & IT Support Specialist
              </p>

              {/* Summary Description */}
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                {PROFILE.summary}
              </p>

              {/* Key Competency Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-3 py-1 rounded-lg bg-slate-800/80 border border-cyan-500/20 text-cyan-300 text-xs font-mono flex items-center space-x-1.5">
                  <Icons.Wrench />
                  <span>Software Troubleshooting</span>
                </span>
                <span className="px-3 py-1 rounded-lg bg-slate-800/80 border border-emerald-500/20 text-emerald-300 text-xs font-mono flex items-center space-x-1.5">
                  <Icons.Code />
                  <span>HTML/CSS UI Design</span>
                </span>
                <span className="px-3 py-1 rounded-lg bg-slate-800/80 border border-violet-500/20 text-violet-300 text-xs font-mono flex items-center space-x-1.5">
                  <Icons.Shield />
                  <span>Malware Isolation</span>
                </span>
                <span className="px-3 py-1 rounded-lg bg-slate-800/80 border border-blue-500/20 text-blue-300 text-xs font-mono flex items-center space-x-1.5">
                  <Icons.Cpu />
                  <span>Hardware Diagnostics</span>
                </span>
              </div>

              {/* Call to Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => setChatOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-400 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-slate-950 font-bold shadow-[0_0_25px_rgba(0,242,254,0.35)] flex items-center space-x-2.5 transition transform active:scale-95"
                >
                  <Icons.Bot />
                  <span>Ask AI Technical Specialist</span>
                </button>

                <button
                  onClick={() => setShowPrintModal(true)}
                  className="px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 hover:border-cyan-400 font-semibold flex items-center space-x-2.5 transition"
                >
                  <Icons.Printer />
                  <span>Print / Export PDF Resume</span>
                </button>

                <a
                  href="#contact"
                  className="px-5 py-3.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/50 font-medium transition text-sm flex items-center space-x-1.5"
                >
                  <span>Contact Me</span>
                  <Icons.ExternalLink />
                </a>
              </div>

              {/* Fast Stats Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800">
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80">
                  <span className="block text-2xl font-bold font-mono text-cyan-400">4th Yr</span>
                  <span className="text-xs text-slate-400">BS Computer Science</span>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80">
                  <span className="block text-2xl font-bold font-mono text-emerald-400">100%</span>
                  <span className="text-xs text-slate-400">Dedicated Support</span>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80">
                  <span className="block text-2xl font-bold font-mono text-sky-400">22 yrs</span>
                  <span className="text-xs text-slate-400">Born May 20, 2004</span>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80">
                  <span className="block text-2xl font-bold font-mono text-purple-400">{"< 1 hr"}</span>
                  <span className="text-xs text-slate-400">Quick Response Time</span>
                </div>
              </div>

            </div>

            {/* Right: Futuristic Holographic Studio Showcase */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              
              {/* Holographic Studio Stage Box */}
              <div className="holo-studio-stage w-full max-w-[420px] p-6 pt-10 pb-16 relative overflow-visible">
                
                {/* Floating Interactive Dialogue Speech Bubble (Can be closed with X, returned by clicking picture) */}
                {showDialogue ? (
                  <div className="dialogue-speech-bubble">
                    <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-cyan-500/20 text-[11px] font-mono">
                      <span className="text-cyan-300 font-bold flex items-center space-x-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                        <span>DOMINIC // AI AVATAR</span>
                      </span>
                      <div className="flex items-center space-x-2">
                        <span className="text-violet-400 uppercase text-[10px] tracking-wider font-semibold">
                          [{avatarEmotion}]
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowDialogue(false);
                          }}
                          title="Remove dialogue (Click picture to return)"
                          className="w-5 h-5 flex items-center justify-center rounded-md bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 border border-slate-700 transition text-xs font-bold"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed font-sans">
                      {dialogueText}
                    </p>
                    <div className="mt-2 pt-1 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>Click avatar to interact</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowDialogue(false);
                        }}
                        className="text-cyan-400/80 hover:text-red-400 hover:underline transition"
                      >
                        [Remove ✕]
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowDialogue(true);
                    }}
                    className="absolute -top-3 right-0 z-30 bg-slate-900/95 border border-cyan-500/50 text-cyan-300 px-3 py-1.5 rounded-full text-[11px] font-mono shadow-xl cursor-pointer hover:bg-cyan-500/20 hover:scale-105 transition flex items-center space-x-1.5 animate-pulse"
                    title="Click picture to return dialogue"
                  >
                    <span>💬 Click picture to return dialogue</span>
                  </div>
                )}

                {/* Floating Minimalist Telemetry Card: Top Left */}
                <div className="floating-telemetry-card -top-3 -left-4 hidden sm:block">
                  <div className="text-slate-400 text-[10px]">DIAGNOSTIC CORE</div>
                  <div className="text-cyan-300 font-bold flex items-center space-x-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                    <span>ONLINE // 12ms</span>
                  </div>
                </div>

                {/* Floating Minimalist Telemetry Card: Bottom Right */}
                <div className="floating-telemetry-card -bottom-4 -right-2 hidden sm:block">
                  <div className="text-slate-400 text-[10px]">SECURITY SHIELD</div>
                  <div className="text-emerald-400 font-bold flex items-center space-x-1 mt-0.5">
                    <Icons.Check />
                    <span>ZERO THREATS</span>
                  </div>
                </div>

                {/* Hologram Stage Lighting Emitter Beams */}
                <div className="holo-emitter-ring"></div>
                <div className="holo-emitter-ring-inner"></div>

                {/* Central Floating Hologram Projection Card */}
                <div
                  onClick={handleAvatarClick}
                  className="holo-projection-card iridescent-border rounded-3xl p-3 mx-auto w-64 sm:w-72 cursor-pointer group"
                  title={showDialogue ? "Click avatar to cycle dialogue and emotions!" : "Click picture to return dialogue!"}
                >
                  {/* Holographic Scanline Laser Sweep */}
                  <div className="holo-scanline"></div>

                  {/* Inner Frame */}
                  <div className="relative rounded-2xl overflow-hidden aspect-square bg-slate-950/80">
                    <img
                      src={usePhotoFallback ? PROFILE.photo : PROFILE.avatar}
                      alt="Dominic M. Blancaflor"
                      className="w-full h-full object-cover object-center filter contrast-105 group-hover:scale-105 transition duration-500 ease-out"
                    />

                    {/* Translucent Iridescent Holographic Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070b14]/90 via-transparent to-cyan-500/10 pointer-events-none"></div>
                    <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/15 via-transparent to-cyan-400/20 mix-blend-screen pointer-events-none"></div>
                    
                    {/* Top HUD Overlay */}
                    <div className="absolute top-2.5 left-2.5 bg-slate-950/85 backdrop-blur-md px-2.5 py-1 rounded-md border border-cyan-500/30 font-mono text-[10px] text-cyan-300 flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                      <span>HOLOGRAM PROJECTION</span>
                    </div>

                    {/* Bottom HUD Name Plate */}
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-slate-950/90 backdrop-blur-md p-2.5 rounded-xl border border-cyan-500/30">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-bold text-white text-xs">Dominic M. Blancaflor</div>
                          <div className="text-[10px] text-cyan-400 font-mono">STI College Lucena</div>
                        </div>
                        <span className="px-2 py-0.5 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono rounded-full">
                          ACTIVE
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dark Sleek Studio Desk Surface & Floor Reflection */}
                <div className="holo-desk-surface"></div>
                <div className="holo-desk-reflection"></div>

                {/* Interactive Emotion / Dialogue Quick Selectors */}
                <div className="mt-8 relative z-20 flex flex-wrap items-center justify-center gap-2">
                  <span className="text-[10px] font-mono text-slate-400 w-full text-center block mb-1">
                    SELECT AVATAR EMOTION & DIALOGUE:
                  </span>
                  {[
                    { id: 'welcoming', label: '👋 Greeting', color: 'cyan' },
                    { id: 'diagnosing', label: '🧐 Diagnosing', color: 'sky' },
                    { id: 'security', label: '🛡️ Security', color: 'violet' },
                    { id: 'hardware', label: '⚙️ Hardware', color: 'emerald' },
                    { id: 'solving', label: '💡 Quick Fix', color: 'amber' }
                  ].map(btn => (
                    <button
                      key={btn.id}
                      onClick={() => handleEmotionChange(btn.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition ${
                        avatarEmotion === btn.id
                          ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-bold shadow-[0_0_12px_rgba(0,242,254,0.4)]'
                          : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-700/80'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}

                  {/* Toggle Between Illustrated Avatar & Real Photo */}
                  <button
                    onClick={() => setUsePhotoFallback(!usePhotoFallback)}
                    className="mt-2 text-[10px] font-mono text-cyan-400 hover:underline flex items-center space-x-1"
                  >
                    <span>Switch to {usePhotoFallback ? 'Illustrated Avatar 🎨' : 'Real Photo 📷'}</span>
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- ABOUT & PROFESSIONAL BACKGROUND --- */}
      <section id="about" className="py-20 bg-slate-950/60 border-y border-slate-800/80 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
              // 01. PROFILE & METHODOLOGY
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              About Dominic M. Blancaflor
            </h3>
            <p className="mt-4 text-slate-400">
              Passionate Computer Science student with practical experience in diagnosing software defects, testing user interfaces, and providing empathetic technical guidance to non-technical end users.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Technical Troubleshooting */}
            <div className="glow-card rounded-2xl p-6 sm:p-8">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6">
                <Icons.Wrench />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Software Troubleshooting</h4>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Adept at isolating tricky software bugs, handling OS runtime glitches, inspecting Windows Event logs, and configuring services to restore mission-critical systems smoothly.
              </p>
              <ul className="text-xs font-mono text-cyan-300/80 space-y-1.5">
                <li>+ Event Viewer & Log Analysis</li>
                <li>+ Windows & App Configuration</li>
                <li>+ Dependency & Cache Repair</li>
              </ul>
            </div>

            {/* Card 2: Web Testing & UI Design */}
            <div className="glow-card rounded-2xl p-6 sm:p-8">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                <Icons.Code />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">HTML/CSS & UI Testing</h4>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Skilled in crafting clean, accessible HTML structures and modern CSS/Tailwind layouts. Actively conducts cross-browser UI testing to ensure responsive behavior across devices.
              </p>
              <ul className="text-xs font-mono text-emerald-300/80 space-y-1.5">
                <li>+ Responsive Mobile & Desktop Layouts</li>
                <li>+ Browser DevTools Inspection</li>
                <li>+ Bug Reproduction & Edge-Case QA</li>
              </ul>
            </div>

            {/* Card 3: End-User Assistance */}
            <div className="glow-card rounded-2xl p-6 sm:p-8">
              <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400 mb-6">
                <Icons.Shield />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">User-Centric IT Support</h4>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Passionate about communicating complex technical concepts in plain, approachable language. Believes that patient guidance and rapid turnaround build trust with users.
              </p>
              <ul className="text-xs font-mono text-violet-300/80 space-y-1.5">
                <li>+ Empathetic Tech Support & Helpdesk</li>
                <li>+ Clear Step-by-Step Documentation</li>
                <li>+ Rapid Issue Triage & Escalation</li>
              </ul>
            </div>

          </div>

          {/* Personal Bio Details Bar */}
          <div className="mt-12 p-6 rounded-2xl bg-slate-900/60 border border-cyan-500/20 backdrop-blur-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <div className="text-xs font-mono text-slate-400">FULL NAME</div>
              <div className="text-sm font-semibold text-white mt-1">Dominic M. Blancaflor</div>
            </div>
            <div>
              <div className="text-xs font-mono text-slate-400">BIRTHDATE</div>
              <div className="text-sm font-semibold text-cyan-300 mt-1">May 20, 2004 (22 yrs old)</div>
            </div>
            <div>
              <div className="text-xs font-mono text-slate-400">CURRENT DEGREE</div>
              <div className="text-sm font-semibold text-white mt-1">BS Computer Science (STI College)</div>
            </div>
            <div>
              <div className="text-xs font-mono text-slate-400">PRIMARY FOCUS</div>
              <div className="text-sm font-semibold text-emerald-300 mt-1">IT Support & Web QA Testing</div>
            </div>
          </div>

        </div>
      </section>

      {/* --- SKILLS & COMPETENCIES SECTION --- */}
      <section id="skills" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
                // 02. TECHNICAL CAPABILITIES
              </h2>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
                Skills & Core Competencies
              </h3>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
              {[
                { id: 'all', label: 'All Capabilities' },
                { id: 'support', label: 'IT & Troubleshooting' },
                { id: 'web', label: 'HTML/CSS UI' },
                { id: 'testing', label: 'Testing & QA' },
                { id: 'communication', label: 'User Assistance' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSkillTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition ${
                    activeSkillTab === tab.id
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(0,242,254,0.4)]'
                      : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Skill Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSkills.map((skill, idx) => (
              <div key={idx} className="glow-card rounded-xl p-6 transition duration-300">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-base font-bold text-white flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    <span>{skill.name}</span>
                  </h4>
                  <span className="text-xs font-mono font-bold text-cyan-400">{skill.level}%</span>
                </div>
                
                <p className="text-xs text-slate-400 mb-4">{skill.desc}</p>
                
                {/* Progress Bar */}
                <div className="w-full bg-slate-800/80 h-2 rounded-full overflow-hidden p-[1px]">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 via-sky-400 to-violet-500 rounded-full transition-all duration-700 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Tool Arsenal Pills */}
          <div className="mt-12 p-6 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-mono text-cyan-300 flex items-center space-x-2">
              <Icons.Terminal />
              <span>HANDS-ON TOOLKIT & ENVIRONMENTS:</span>
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                "Windows OS Diagnostics",
                "Chrome & Edge DevTools",
                "HTML5 Semantic Markup",
                "CSS3 Flexbox & Grid",
                "Tailwind CSS",
                "System Event Viewer",
                "Command Prompt & PowerShell",
                "Network Config (ipconfig/ping/DNS)",
                "Bug Tracking Documentation",
                "End-User Helpdesk Procedures"
              ].map((badge, bidx) => (
                <span
                  key={bidx}
                  className="px-3 py-1 rounded-md bg-slate-800/90 text-slate-300 border border-slate-700 text-xs font-mono"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* --- INTERACTIVE IT TROUBLESHOOTING LAB --- */}
      <section id="lab" className="py-20 bg-slate-950/80 border-y border-slate-800 relative interactive-lab">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">
              // 03. PRACTICAL SIMULATOR
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Interactive IT Troubleshooting Lab
            </h3>
            <p className="mt-4 text-slate-400">
              Explore how Dominic systematically investigates, isolates, and resolves real-world IT issues and web defects. Click any scenario below to view the diagnostic trace.
            </p>
          </div>

          {/* Scenario Selector Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {PROFILE.troubleshootingCases.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCase(c.id)}
                className={`text-left p-5 rounded-xl border transition ${
                  selectedCase === c.id
                    ? 'bg-slate-900 border-cyan-400 shadow-[0_0_20px_rgba(0,242,254,0.15)] ring-1 ring-cyan-400'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                    {c.tag}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">Severity: {c.severity}</span>
                </div>
                <h4 className="font-bold text-sm text-white line-clamp-2">{c.title}</h4>
              </button>
            ))}
          </div>

          {/* Active Scenario Inspector Terminal */}
          <div className="rounded-2xl bg-slate-900/90 border border-cyan-500/30 p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden font-mono text-sm">
            
            {/* Terminal Window Bar */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
                <span className="text-xs text-slate-400 ml-2">diagnostic-console // {activeCaseObj.id}</span>
              </div>
              <span className="text-xs text-emerald-400 font-bold flex items-center space-x-1">
                <Icons.Check />
                <span>RESOLVED & VERIFIED</span>
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-sans">
              
              {/* Problem Statement & Symptoms */}
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-mono text-cyan-400 block mb-1">STAGE 01: REPORTED SYMPTOM</span>
                  <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-300 text-sm">
                    {activeCaseObj.symptom}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-mono text-yellow-400 block mb-1">STAGE 02: DIAGNOSTIC TRACE</span>
                  <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-300 text-sm">
                    {activeCaseObj.diagnosis}
                  </div>
                </div>
              </div>

              {/* Resolution & Outcome */}
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-mono text-emerald-400 block mb-1">STAGE 03: APPLIED RESOLUTION</span>
                  <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-300 text-sm">
                    {activeCaseObj.resolution}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-mono text-sky-400 block mb-1">STAGE 04: VERIFIED OUTCOME</span>
                  <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-emerald-300 text-sm font-semibold flex items-center space-x-2">
                    <Icons.Check />
                    <span>{activeCaseObj.result}</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* --- EDUCATION JOURNEY --- */}
      <section id="education" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
              // 04. ACADEMIC FOUNDATION
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Education Timeline
            </h3>
            <p className="mt-4 text-slate-400">
              Dominic's formal Computer Science journey and foundational educational background.
            </p>
          </div>

          <div className="space-y-8 max-w-4xl mx-auto">
            {PROFILE.education.map((edu, idx) => (
              <div key={idx} className="glow-card rounded-2xl p-6 sm:p-8 relative">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-slate-800 gap-2">
                  <div>
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">{edu.level}</span>
                    <h4 className="text-2xl font-bold text-white mt-1">{edu.school}</h4>
                    <p className="text-sm text-slate-300 font-medium">{edu.program}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="inline-block px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/30 text-xs font-mono">
                      {edu.period}
                    </span>
                    <div className="text-xs text-emerald-400 font-mono mt-1">{edu.status}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-mono text-slate-400">KEY HIGHLIGHTS:</div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-300">
                    {edu.highlights.map((h, hidx) => (
                      <li key={hidx} className="flex items-start space-x-2">
                        <span className="text-cyan-400 mt-1 flex-shrink-0">▹</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* --- CONTACT & GET IN TOUCH SECTION (Configured for dominicblancaflor5@gmail.com) --- */}
      <section id="contact" className="py-20 bg-slate-950/70 border-t border-slate-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
              // 05. DIRECT COMMUNICATIONS
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Send Dominic a Direct Message
            </h3>
            <p className="mt-4 text-slate-400">
              Have an IT support requirement, web QA opportunity, or technical question? All messages are routed directly to <span className="text-cyan-300 font-mono font-semibold">dominicblancaflor5@gmail.com</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Contact Direct Cards */}
            <div className="lg:col-span-5 space-y-4">
              
              {/* Primary Email Card */}
              <div className="glow-card rounded-xl p-5 flex items-center justify-between group border-cyan-500/30">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Icons.Mail />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-cyan-400 font-semibold">PRIMARY GMAIL INBOX</div>
                    <a href={`mailto:${PROFILE.email}`} className="text-base font-bold text-white hover:text-cyan-400 transition break-all">
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => copyToClipboard(PROFILE.email, 'Gmail address')}
                    title="Copy Email Address"
                    className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
                  >
                    <Icons.Copy />
                  </button>
                  <button
                    onClick={openInGmailWeb}
                    title="Compose in Gmail Web"
                    className="p-2.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 transition text-xs font-mono"
                  >
                    Gmail ↗
                  </button>
                </div>
              </div>

              {/* Phone Card */}
              <div className="glow-card rounded-xl p-5 flex items-center justify-between group">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Icons.Phone />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-400">PHONE & MOBILE</div>
                    <a href={`tel:${PROFILE.phone}`} className="text-base font-bold text-white hover:text-emerald-400 transition">
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(PROFILE.phone, 'Phone number')}
                  title="Copy Phone Number"
                  className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
                >
                  <Icons.Copy />
                </button>
              </div>

              {/* Facebook Card */}
              <a
                href={`https://www.facebook.com/search/top?q=${encodeURIComponent(PROFILE.facebook)}`}
                target="_blank"
                rel="noreferrer"
                className="glow-card rounded-xl p-5 flex items-center justify-between group block"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold font-mono">
                    fb
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-400">FACEBOOK</div>
                    <div className="text-base font-bold text-white group-hover:text-blue-400 transition">
                      {PROFILE.facebook}
                    </div>
                  </div>
                </div>
                <div className="text-slate-500 group-hover:text-cyan-400 transition">
                  <Icons.ExternalLink />
                </div>
              </a>

              {/* Instagram Card */}
              <a
                href={`https://www.instagram.com/`}
                target="_blank"
                rel="noreferrer"
                className="glow-card rounded-xl p-5 flex items-center justify-between group block"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-pink-600/10 border border-pink-500/30 flex items-center justify-center text-pink-400 font-bold font-mono">
                    ig
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-400">INSTAGRAM</div>
                    <div className="text-base font-bold text-white group-hover:text-pink-400 transition">
                      {PROFILE.facebook}
                    </div>
                  </div>
                </div>
                <div className="text-slate-500 group-hover:text-cyan-400 transition">
                  <Icons.ExternalLink />
                </div>
              </a>

            </div>

            {/* Direct Message Form to dominicblancaflor5@gmail.com */}
            <div className="lg:col-span-7">
              <div className="glow-card rounded-2xl p-6 sm:p-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-white">Send Dominic a Direct Message</h4>
                    <p className="text-xs text-cyan-400 font-mono mt-0.5">
                      // RECEIVING GMAIL: dominicblancaflor5@gmail.com
                    </p>
                  </div>
                  <span className="px-2.5 py-1 bg-cyan-950 border border-cyan-500/40 text-cyan-300 rounded-full text-[11px] font-mono">
                    GMAIL DIRECT
                  </span>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">YOUR NAME</label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="e.g. Alex Santos"
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">YOUR EMAIL</label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="alex@example.com"
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">SUBJECT / TOPIC</label>
                    <input
                      type="text"
                      required
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      placeholder="e.g. IT Support Inquiry / Web Testing Project"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">MESSAGE</label>
                    <textarea
                      rows={4}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Describe your issue, computer specifications, or project details..."
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400 transition resize-none"
                    ></textarea>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold transition flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(0,242,254,0.25)] text-sm"
                    >
                      <Icons.Mail />
                      <span>Send to dominicblancaflor5@gmail.com</span>
                    </button>

                    <button
                      type="button"
                      onClick={openInGmailWeb}
                      className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 hover:border-cyan-400 font-semibold transition flex items-center justify-center space-x-2 text-sm"
                    >
                      <span>Draft Directly in Gmail Web</span>
                      <Icons.ExternalLink />
                    </button>
                  </div>
                </form>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-12 bg-[#040711] border-t border-slate-900 text-center text-xs text-slate-500 no-print">
        <div className="max-w-7xl mx-auto px-4 space-y-4">
          <div className="flex items-center justify-center space-x-3 text-slate-400 font-mono">
            <span>Dominic M. Blancaflor</span>
            <span>•</span>
            <span>STI College Lucena</span>
            <span>•</span>
            <span>BS Computer Science</span>
          </div>
          <p>© {new Date().getFullYear()} Dominic M. Blancaflor. All rights reserved.</p>
          <div className="flex justify-center space-x-4 pt-2">
            <button
              onClick={() => setShowPrintModal(true)}
              className="text-cyan-400 hover:underline font-mono"
            >
              [Print / Export PDF Resume]
            </button>
            <button
              onClick={() => setChatOpen(true)}
              className="text-violet-400 hover:underline font-mono"
            >
              [Ask AI Specialist]
            </button>
          </div>
        </div>
      </footer>

      {/* --- DOCKED / FLOATING INTERACTIVE EXPERT AI CHATBOT --- */}
      <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 no-print ${chatOpen ? 'w-full max-w-lg' : 'w-auto'}`}>
        {!chatOpen ? (
          <button
            onClick={() => setChatOpen(true)}
            className="flex items-center space-x-3 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-400 to-violet-600 text-slate-950 font-bold shadow-[0_0_25px_rgba(0,242,254,0.45)] hover:scale-105 transition transform active:scale-95"
          >
            <div className="relative">
              <Icons.Bot />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            </div>
            <span>Chat with AI IT Specialist</span>
          </button>
        ) : (
          <div className="bg-[#0b1120] border border-cyan-500/40 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col h-[600px] max-h-[88vh] backdrop-blur-2xl">
            
            {/* Chatbot Header */}
            <div className="px-5 py-3.5 bg-slate-900 border-b border-cyan-500/20 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                  <Icons.Bot />
                </div>
                <div>
                  <div className="text-sm font-bold text-white flex items-center space-x-1.5">
                    <span>Dominic AI • IT Diagnostic Specialist</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  </div>
                  <div className="text-[11px] text-cyan-400 font-mono">Hardware • OS & Software • Cybersecurity</div>
                </div>
              </div>

              <div className="flex items-center space-x-1">
                <button
                  onClick={() => {
                    setChatMessages([
                      {
                        id: 1,
                        sender: 'bot',
                        text: "Conversation reset. Hello! I'm ready to help you diagnose hardware issues, remove malware, or troubleshoot OS problems. What's happening with your computer?",
                        time: 'Just now'
                      }
                    ]);
                  }}
                  title="Clear Conversation"
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 text-xs"
                >
                  Clear
                </button>
                <button
                  onClick={() => setChatOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                >
                  <Icons.Close />
                </button>
              </div>
            </div>

            {/* Specialist Mode Tabs */}
            <div className="px-3 py-2 bg-slate-950 border-b border-slate-800 flex items-center gap-1.5 text-xs overflow-x-auto scrollbar-none">
              <span className="text-[10px] font-mono text-slate-500 pl-1 uppercase">MODE:</span>
              {[
                { id: 'auto', label: '🤖 Auto-Detect' },
                { id: 'support', label: '🛠️ IT Support' },
                { id: 'security', label: '🛡️ Malware & Security' },
                { id: 'hardware', label: '⚙️ Hardware Diagnostics' }
              ].map(m => (
                <button
                  key={m.id}
                  onClick={() => setChatMode(m.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono whitespace-nowrap transition ${
                    chatMode === m.id
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Quick Prompt Scenario Chips */}
            <div className="px-4 py-2 bg-slate-950/70 border-b border-slate-800/80 flex gap-2 overflow-x-auto scrollbar-none text-xs">
              {[
                { text: "My PC is infected / suspicious pop-ups", mode: 'security' },
                { text: "Computer turns on, but screen is black & beeping", mode: 'hardware' },
                { text: "Windows is extremely slow and freezing", mode: 'support' },
                { text: "Laptop fan is making loud grinding noise", mode: 'hardware' },
                { text: "Wi-Fi says connected but no internet", mode: 'support' },
                { text: "Who is Dominic and what are his skills?", mode: 'auto' }
              ].map((chip, cidx) => (
                <button
                  key={cidx}
                  onClick={() => handlePromptChipClick(chip.text, chip.mode)}
                  className="whitespace-nowrap px-2.5 py-1 rounded-md bg-slate-800/80 text-cyan-300 hover:bg-cyan-500/20 border border-cyan-500/20 transition font-mono text-[11px]"
                >
                  {chip.text}
                </button>
              ))}
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 font-sans text-sm">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-4 py-3 ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-medium'
                        : 'bg-slate-800/90 border border-slate-700/80 text-slate-200'
                    }`}
                  >
                    <div className="whitespace-pre-wrap leading-relaxed">{msg.text}</div>
                    <div className={`text-[10px] mt-1 text-right ${msg.sender === 'user' ? 'text-slate-900/70' : 'text-slate-400'}`}>
                      {msg.time}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-800/80 border border-slate-700 rounded-2xl px-4 py-3 flex items-center space-x-1.5 text-cyan-400">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce"></span>
                    <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 rounded-full bg-sky-400 animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}
              <div ref={chatBottomRef}></div>
            </div>

            {/* Message Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center space-x-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Describe your computer problem or symptom..."
                className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-slate-950 font-bold transition flex items-center justify-center"
              >
                <Icons.Send />
              </button>
            </form>

          </div>
        )}
      </div>

      {/* --- FORMAL PRINT / EXPORT PDF MODAL --- */}
      {showPrintModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto no-print">
          <div className="bg-[#0b1120] border border-cyan-500/30 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            
            {/* Modal Header */}
            <div className="p-5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Icons.Printer />
                  <span>Resume Print / PDF Export Preview</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Formatted in executive A4 format. Click 'Print / Save as PDF' below to open the native browser print dialog.
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={handlePrint}
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm flex items-center space-x-2 shadow-[0_0_15px_rgba(0,242,254,0.3)] transition"
                >
                  <Icons.Printer />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  onClick={() => setShowPrintModal(false)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                >
                  <Icons.Close />
                </button>
              </div>
            </div>

            {/* Document Preview Area (Formatted Clean Resume) */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 bg-white text-slate-900 font-sans">
              
              {/* Resume Header */}
              <div className="border-b-2 border-slate-900 pb-5 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                <div>
                  <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 uppercase">
                    {PROFILE.name}
                  </h1>
                  <p className="text-sm font-semibold text-slate-700 mt-1 uppercase tracking-wider">
                    {PROFILE.title}
                  </p>
                </div>
                <div className="mt-3 sm:mt-0 text-xs text-slate-600 sm:text-right space-y-0.5 font-mono">
                  <div><strong>Phone:</strong> {PROFILE.phone}</div>
                  <div><strong>Email:</strong> {PROFILE.email}</div>
                  <div><strong>Birthdate:</strong> {PROFILE.birthdate}</div>
                  <div><strong>Social:</strong> {PROFILE.facebook}</div>
                </div>
              </div>

              {/* Summary */}
              <div className="mb-6">
                <h2 className="text-xs font-bold font-mono tracking-widest text-slate-950 uppercase border-b border-slate-300 pb-1 mb-2">
                  Professional Summary
                </h2>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {PROFILE.summary}
                </p>
              </div>

              {/* Education */}
              <div className="mb-6">
                <h2 className="text-xs font-bold font-mono tracking-widest text-slate-950 uppercase border-b border-slate-300 pb-1 mb-3">
                  Education
                </h2>
                <div className="space-y-4">
                  {PROFILE.education.map((edu, idx) => (
                    <div key={idx} className="text-xs">
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>{edu.school}</span>
                        <span className="font-mono">{edu.period}</span>
                      </div>
                      <div className="text-slate-600 italic">{edu.program} ({edu.level})</div>
                      <ul className="list-disc list-inside mt-1.5 space-y-0.5 text-slate-700">
                        {edu.highlights.map((h, hidx) => (
                          <li key={hidx}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Skills & Competencies */}
              <div className="mb-6">
                <h2 className="text-xs font-bold font-mono tracking-widest text-slate-950 uppercase border-b border-slate-300 pb-1 mb-3">
                  Core Skills & Technical Competencies
                </h2>
                <div className="grid grid-cols-2 gap-4 text-xs text-slate-700">
                  <div>
                    <strong>IT Support & Troubleshooting:</strong>
                    <p className="mt-1">Hardware/software diagnostics, system repair, Event Viewer log analysis, OS configuration, network connectivity troubleshooting (DNS, IP).</p>
                  </div>
                  <div>
                    <strong>Web Design & Quality Assurance:</strong>
                    <p className="mt-1">HTML5 semantic markup, CSS3 styling, responsive layouts, web application bug reproduction, DevTools inspection, user acceptance testing.</p>
                  </div>
                  <div>
                    <strong>End-User Communication:</strong>
                    <p className="mt-1">Clear technical explanation for non-technical users, empathetic support, ticket documentation, fast incident triage.</p>
                  </div>
                  <div>
                    <strong>Environments & Tools:</strong>
                    <p className="mt-1">Windows OS, PowerShell, Command Line, Web Browser DevTools, Tailwind CSS, Helpdesk Ticketing.</p>
                  </div>
                </div>
              </div>

              {/* Practical Troubleshooting Cases */}
              <div>
                <h2 className="text-xs font-bold font-mono tracking-widest text-slate-950 uppercase border-b border-slate-300 pb-1 mb-3">
                  Selected Practical Troubleshooting Experience
                </h2>
                <div className="space-y-3 text-xs text-slate-700">
                  {PROFILE.troubleshootingCases.map((c, idx) => (
                    <div key={idx} className="border-l-2 border-slate-400 pl-3">
                      <div className="font-bold text-slate-900">{c.title} ({c.tag})</div>
                      <div className="text-slate-600 mt-0.5"><span className="font-semibold">Action:</span> {c.resolution}</div>
                      <div className="text-slate-800 font-semibold mt-0.5"><span className="text-slate-600 font-normal">Result:</span> {c.result}</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Bottom Actions */}
            <div className="p-4 bg-slate-900 border-t border-slate-800 flex justify-end space-x-3">
              <button
                onClick={() => setShowPrintModal(false)}
                className="px-4 py-2 rounded-xl text-slate-300 hover:bg-slate-800 text-sm"
              >
                Close Preview
              </button>
              <button
                onClick={handlePrint}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm flex items-center space-x-2 shadow-[0_0_15px_rgba(0,242,254,0.3)]"
              >
                <Icons.Printer />
                <span>Launch Print Dialog</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* --- HIDDEN PRINT-ONLY RESUME CONTAINER --- */}
      <div className="hidden print-only p-8 text-black bg-white max-w-4xl mx-auto">
        <div className="border-b-2 border-black pb-4 mb-4">
          <h1 className="text-2xl font-bold uppercase">{PROFILE.name}</h1>
          <p className="text-sm font-semibold">{PROFILE.title}</p>
          <p className="text-xs text-gray-700 mt-1">
            Phone: {PROFILE.phone} | Email: {PROFILE.email} | Birthdate: {PROFILE.birthdate} | Social: {PROFILE.facebook}
          </p>
        </div>

        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase border-b border-gray-400 pb-0.5 mb-1">Professional Summary</h2>
          <p className="text-xs text-gray-800 leading-normal">{PROFILE.summary}</p>
        </div>

        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase border-b border-gray-400 pb-0.5 mb-1">Education</h2>
          {PROFILE.education.map((edu, i) => (
            <div key={i} className="text-xs mb-2">
              <div className="font-bold flex justify-between">
                <span>{edu.school}</span>
                <span>{edu.period}</span>
              </div>
              <div className="italic text-gray-600">{edu.program} ({edu.level})</div>
              <ul className="list-disc list-inside mt-0.5 text-gray-700">
                {edu.highlights.map((h, hi) => (
                  <li key={hi}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mb-4">
          <h2 className="text-xs font-bold uppercase border-b border-gray-400 pb-0.5 mb-1">Technical Skills & Competencies</h2>
          <div className="text-xs text-gray-800 space-y-1">
            <div><strong>IT Troubleshooting:</strong> Simple Troubleshooting, Hardware & Software Diagnostics, System Configuration, Network Basics (DNS/IP).</div>
            <div><strong>Web & UI Design:</strong> HTML/CSS for UI Design, Modern Tailwind CSS, Responsive Mobile Layouts.</div>
            <div><strong>Testing & Quality Assurance:</strong> Web Application Testing, Bug Diagnostics, Edge-Case Verification.</div>
            <div><strong>End-User Support:</strong> Non-Technical User Communication, Step-by-Step Resolution, High Reliability.</div>
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase border-b border-gray-400 pb-0.5 mb-1">Practical Troubleshooting Highlights</h2>
          {PROFILE.troubleshootingCases.map((c, i) => (
            <div key={i} className="text-xs mb-2">
              <div className="font-bold">{c.title}</div>
              <div className="text-gray-700"><span className="font-semibold">Resolution:</span> {c.resolution}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

// Render the application into root
const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}
