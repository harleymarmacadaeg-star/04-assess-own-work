import { FileText, CheckCircle, ShieldCheck, ClipboardList, BookOpen, Puzzle, CheckSquare, AlertOctagon, FileEdit, Award } from 'lucide-react';

export const lessonData = [
  {
    id: 1,
    title: "Lesson Overview",
    icon: <BookOpen className="w-6 h-6" />,
    type: "overview",
    content: {
      intro: "Welcome, Grade 9! In this lesson, we will learn how to check our own work to ensure computer systems are reliable, safe, and meet industry standards. Quality isn't just about fixing a computer; it's about fixing it RIGHT.",
      objectives: [
        "Identify documentation related to quality standards.",
        "Check completed work against workplace standards.",
        "Distinguish between Quality Control (QC) and Quality Assurance (QA).",
        "Record performance indicators and report defects."
      ],
      competencies: [
        "LO 2. Assess Own Work (CSS NC II)",
        "2.1 Identify and use documentation",
        "2.2 Check completed work vs standards",
        "2.3 Identify errors",
        "2.4 Record quality info"
      ]
    }
  },
  {
    id: 2,
    title: "Related Documents",
    icon: <FileText className="w-6 h-6" />,
    type: "standard",
    content: {
      description: "In Computer Systems Servicing, technicians don't guess. We follow official guides to ensure safety and accuracy.",
      sections: [
        {
          title: "1. Service Manuals",
          details: "Technical guides provided by the manufacturer (e.g., Dell, HP) specifically for technicians.",
          keyPoints: [
            "Content: Disassembly steps, schematic diagrams, and part numbers.",
            "Usage: Used when you need to open a laptop without breaking the plastic clips.",
            "Example: 'Lenovo ThinkPad T480 Hardware Maintenance Manual'."
          ]
        },
        {
          title: "2. Operations Manual (User Guide)",
          details: "The booklet that comes in the box for the general user.",
          keyPoints: [
            "Content: How to turn it on, safety warnings, and basic troubleshooting.",
            "Usage: Checking how much RAM a motherboard supports."
          ]
        },
        {
          title: "3. Type Approval Certificates",
          details: "Official government documents proving a device is safe to use.",
          keyPoints: [
            "Example: NTC (National Telecommunications Commission) sticker on a router.",
            "Why it matters: Proves the device won't explode or interfere with other signals."
          ]
        }
      ]
    }
  },
  {
    id: 3,
    title: "Quality Standards",
    icon: <ShieldCheck className="w-6 h-6" />,
    type: "standard",
    content: {
      description: "Quality is checked at three specific stages. We check the parts, the process, and the result.",
      sections: [
        {
          title: "1. Quality of Materials",
          details: "Checking consumables before you use them.",
          keyPoints: [
            "Thermal Paste: Is it fresh or dried out?",
            "Cable Ties: Are they brittle?",
            "Screws: Are the threads stripped?"
          ],
          example: "Throwing away a dried-up tube of thermal paste instead of using it."
        },
        {
          title: "2. Quality of Component Parts",
          details: "Inspecting hardware before installation.",
          keyPoints: [
            "Visual Inspection: Checking for bent pins on a CPU.",
            "Corrosion: Checking for rust on RAM gold contacts.",
            "Compatibility: Ensuring the RAM fits the motherboard slot Double Data Rate 4 or 5(DDR4 vs DDR5)."
          ]
        },
        {
          title: "3. Quality of Final Product",
          details: "Does the computer actually work?",
          keyPoints: [
            "Functionality: Does it boot to Windows?",
            "Stability: Does it stay on for 1 hour without crashing?",
            "Aesthetics: Are the cables hidden (Cable Management)?"
          ]
        }
      ]
    }
  },
  {
    id: 4,
    title: "Checking Process (QC vs QA)",
    icon: <CheckCircle className="w-6 h-6" />,
    type: "comparison",
    content: {
      intro: "These two terms are often confused. QA prevents the bug, QC finds the bug.",
      cards: [
        {
          term: "Quality Control (QC)",
          focus: "The PRODUCT (Reactive)",
          definition: "Checking the final result to find defects before the customer sees them.",
          analogy: "Tasting the soup to see if it is too salty.",
          cssExample: "Using a LAN Tester to check if lights 1-8 blink AFTER crimping."
        },
        {
          term: "Quality Assurance (QA)",
          focus: "The PROCESS (Proactive)",
          definition: "Planning the work to prevent mistakes from happening.",
          analogy: "Following the recipe strictly so the soup WON'T be salty.",
          cssExample: "Training students on T568B color coding and stripping wires correctly BEFORE crimping."
        }
      ]
    }
  },
  {
    id: 5,
    title: "Records & Documents",
    icon: <ClipboardList className="w-6 h-6" />,
    type: "standard",
    content: {
      description: "If it isn't written down, it didn't happen! Documentation is your proof of quality.",
      sections: [
        {
          title: "1. Job Order (JO)",
          details: "The form that starts the work. It lists what the customer wants.",
          keyPoints: [
            "Contains: Customer Name, Unit Model, Complaint.",
            "Rule: Never start work without a signed Job Order."
          ],
          // NEW DATA: The content for the Job Order
          exampleDoc: {
            type: "job_order",
            data: {
              no: "JO-2026-001",
              date: "Feb 03, 2026",
              customer: "Juan Dela Cruz",
              unit: "Lenovo Laptop T480",
              complaint: "No Power / Won't Turn On",
              technician: "Student Tech A"
            }
          }
        },
        {
          title: "2. Inspection Checklist",
          details: "A list of tests to perform before and after repair.",
          keyPoints: [
            "Pre-Repair: Checking for scratches/dents.",
            "Post-Repair: Verifying Audio, WiFi, and Keyboard."
          ],
          // NEW DATA: The content for the Checklist
          exampleDoc: {
            type: "checklist",
            items: [
              { label: "Physical Scratches", status: "NONE" },
              { label: "LCD Screen Display", status: "OK" },
              { label: "Keyboard Keys", status: "OK" },
              { label: "Audio / Speakers", status: "OK" },
              { label: "WiFi Connection", status: "OK" }
            ]
          }
        },
        {
          title: "3. Defect Report",
          details: "A formal record of a broken part found during repair.",
          keyPoints: [
            "Usage: If you find a broken HDD, file this.",
            "Contains: Serial Number, Description of Error."
          ],
          // NEW DATA: The content for the Report
          exampleDoc: {
            type: "report",
            data: {
              reportNo: "DR-99",
              item: "Hard Disk Drive (500GB)",
              serial: "WD-WX55001",
              issue: "Clicking sound, not detected in BIOS.",
              action: "For Replacement"
            }
          }
        }
      ]
    }
  },
  {
    id: 6,
    title: "Activity 1: ID the Doc",
    icon: <Puzzle className="w-6 h-6" />,
    type: "quiz_interactive",
    content: {
      instruction: "LO 2.1: Identify the correct document for each real-life scenario.",
      questions: [
        {
          id: 1,
          question: "You need to know the correct screw size for the motherboard standoffs.",
          options: ["Operations Manual", "Service Manual", "Job Order", "Defect Report"],
          correct: 1 
        },
        {
          id: 2,
          question: "A client wants you to reformat their PC. Which form initiates this work?",
          options: ["Type Approval", "Inspection Report", "Job Order", "Quality Control Checklist"],
          correct: 2
        },
        {
          id: 3,
          question: "You finished assembling a PC. Which document proves it passed safety standards?",
          options: ["Type Approval Certificate", "Service Manual", "Operations Manual", "Inventory Log"],
          correct: 0
        }
      ]
    }
  },
  {
    id: 7,
    title: "Activity 2: QC Simulator",
    icon: <CheckSquare className="w-6 h-6" />,
    type: "simulation",
    content: {
      instruction: "LO 2.2 & 2.3: Act as the Quality Control Officer. Pass or Fail these tasks.",
      scenarios: [
        {
          id: 1,
          task: "Crimping RJ45 Cable",
          observation: "Pins 1, 2, and 3 light up on the tester. Pins 4-8 are dead.",
          isPass: false,
          reason: "Open circuit / Improper crimp"
        },
        {
          id: 2,
          task: "Thermal Paste Application",
          observation: "Paste is applied in a small pea-sized dot in the center of the CPU.",
          isPass: true,
          reason: "Correct application method"
        },
        {
          id: 3,
          task: "Cable Management",
          observation: "Cables are blocking the CPU fan rotation.",
          isPass: false,
          reason: "Safety hazard / Airflow obstruction"
        }
      ]
    }
  },
  {
    id: 8,
    title: "Activity 3: Spot the Error",
    icon: <AlertOctagon className="w-6 h-6" />,
    type: "error_spotting",
    content: {
      instruction: "LO 2.3: Read the Inspection Report. Click on the items that indicate a FAILURE.",
      reportItems: [
        { id: 1, text: "System boots to Windows 10 Desktop", status: "OK", isError: false },
        { id: 2, text: "CPU Temperature: 85°C at idle", status: "WARNING", isError: true },
        { id: 3, text: "RAM: 8GB detected (matches spec)", status: "OK", isError: false },
        { id: 4, text: "Hard Drive makes clicking sound", status: "CRITICAL", isError: true },
        { id: 5, text: "All USB ports functioning", status: "OK", isError: false }
      ]
    }
  },
  {
    id: 9,
    title: "Activity 4: Log It",
    icon: <FileEdit className="w-6 h-6" />,
    type: "form_simulation",
    content: {
      instruction: "LO 2.4 & 2.5: Simulate recording a deviation in the Quality Log.",
      scenario: "Scenario: You found a scratched RAM stick during assembly."
    }
  },
  {
    id: 10,
    title: "Final Assessment",
    icon: <Award className="w-6 h-6 text-brand-yellow" />,
    type: "final_quiz",
    content: {
      questions: [
        { 
          q: "What is the primary purpose of a Service Manual?", 
          options: ["User instructions", "Repair/Technical guide", "Sales tracking", "Employee attendance"], 
          ans: 1,
          reason: "Service manuals are technical guides containing schematics and disassembly steps for technicians, not general users."
        },
        { 
          q: "Which process focuses on PREVENTING defects?", 
          options: ["Quality Control", "Quality Assurance", "Debugging", "Testing"], 
          ans: 1,
          reason: "Quality Assurance (QA) focuses on the process (prevention), while Quality Control (QC) focuses on the product (detection)."
        },
        { 
          q: "Which document tracks a specific customer request?", 
          options: ["Job Order", "Manual", "Certificate", "Memo"], 
          ans: 0,
          reason: "The Job Order (JO) is the official document that records the customer's complaint and authorizes the repair work."
        },
        { 
          q: "If a computer overheats immediately, which quality standard was likely missed?", 
          options: ["Software update", "Material quality (Thermal paste)", "Documentation", "Packaging"], 
          ans: 1,
          reason: "Thermal paste is a consumable material. If it is dried out or missing, it is a failure of Material Quality."
        },
        { 
          q: "When should you document a defect?", 
          options: ["Never", "Immediately upon finding it", "After fixing it", "Next week"], 
          ans: 1,
          reason: "Documentation must be done immediately to ensure accuracy and provide a record before any changes are made."
        },
        { 
          q: "What is a 'Type Approval'?", 
          options: ["A boss's signature", "Government certification of safety", "A store receipt", "A fast typer"], 
          ans: 1,
          reason: "Type Approval (like NTC or FCC) is a government certification ensuring a device meets safety and frequency standards."
        },
        { 
          q: "Checking if a PC turns on is an example of:", 
          options: ["Quality Assurance", "Quality Control", "Planning", "Designing"], 
          ans: 1,
          reason: "This is a test of the final product to catch defects, which is the definition of Quality Control."
        },
        { 
          q: "Which is a valid 'Performance Indicator'?", 
          options: ["Color of the case", "Repair turnaround time", "Name of the technician", "Brand of screwdriver"], 
          ans: 1,
          reason: "Performance indicators measure success or efficiency. 'Turnaround time' measures how fast the service was completed."
        },
        { 
          q: "Isolating an error means:", 
          options: ["Deleting it", "Hiding it", "Finding the specific cause", "Ignoring it"], 
          ans: 2,
          reason: "Isolation is the diagnostic step where you rule out other possibilities to find the exact component causing the issue."
        },
        { 
          q: "Who is responsible for Quality Standards?", 
          options: ["Only the manager", "Only the client", "The technician (You)", "Nobody"], 
          ans: 2,
          reason: "Under 'Assess Own Work', the technician is primarily responsible for ensuring their output meets standards."
        },
      ]
    }
  }
];