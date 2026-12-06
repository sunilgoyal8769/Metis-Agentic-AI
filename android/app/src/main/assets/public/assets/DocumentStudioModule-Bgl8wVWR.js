import { T as LayoutDashboard, a as signInWithGoogle, b as doc, c as deleteDoc, h as updateDoc, i as handleFirestoreError, l as getDoc, m as setDoc, n as auth, o as signOutMedicalAccount, r as db, t as OperationType, w as onAuthStateChanged, x as serverTimestamp } from "./firebase-BpLSZM0e.js";
import { $ as DocumentSparkleIcon, Bt as Sparkles, Cn as Check, Ct as MarkdownRenderer, Dn as createLucideIcon, En as ArrowRight, Et as require_jsx_runtime, Ft as Upload, Gt as Search, Jt as RefreshCw, Mn as __toESM, Nt as X, Pt as WandSparkles, Q as DocumentPreviewModal, Qt as Plus, Rt as Trash2, Sn as ChevronLeft, Tn as ArrowUp, Wt as Send, X as ChatExportModal, Z as loadFullSessionMessages, Zt as Presentation, _t as saveManualDocument, at as analyzeDocuments, bt as updateDocumentMeta, ct as createDocFolder, dt as editDocumentWithAi, et as FormatIcon, fn as FileText, ft as editPresentationSlide, gn as Download, gt as runPdfOperation, hn as Eye, ht as renderPdfPagesToImages, kn as require_react, lt as deleteDocFolder, mn as FileSearch, mt as fetchVaultFiles, nt as formatFileSize, on as MessageSquare, ot as convertDocumentFiles, pn as FileSpreadsheet, pt as fetchDocumentPreview, qt as RotateCw, rn as Paperclip, rt as purify_default, sn as LoaderCircle, st as createAiDocument, tn as PenLine, tt as formatDocDate, un as Image, ut as deleteDocumentFile, vn as Clock, vt as sendDocumentAssistantMessage, xn as ChevronRight, xt as uploadDocumentFile, yt as triggerDocumentDownload } from "./index-DoSBLEjA.js";
import { a as CloudOff, i as Cloud, n as History, r as FolderOpen, t as Save } from "./save-BNmz1j5S.js";
import { n as ArrowDown, t as FilePlus2 } from "./file-plus-2-DXkDN1Yb.js";
import { n as FolderPlus, t as Scissors } from "./scissors-DhO_Wi34.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowRightLeft = createLucideIcon("arrow-right-left", [
	["path", {
		d: "m16 3 4 4-4 4",
		key: "1x1c3m"
	}],
	["path", {
		d: "M20 7H4",
		key: "zbl0bi"
	}],
	["path", {
		d: "m8 21-4-4 4-4",
		key: "h9nckh"
	}],
	["path", {
		d: "M4 17h16",
		key: "g4d7ey"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Bold = createLucideIcon("bold", [["path", {
	d: "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8",
	key: "mg9rjx"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Folder = createLucideIcon("folder", [["path", {
	d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
	key: "1kt360"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Heading1 = createLucideIcon("heading-1", [
	["path", {
		d: "M4 12h8",
		key: "17cfdx"
	}],
	["path", {
		d: "M4 18V6",
		key: "1rz3zl"
	}],
	["path", {
		d: "M12 18V6",
		key: "zqpxq5"
	}],
	["path", {
		d: "m17 12 3-2v8",
		key: "1hhhft"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Heading2 = createLucideIcon("heading-2", [
	["path", {
		d: "M4 12h8",
		key: "17cfdx"
	}],
	["path", {
		d: "M4 18V6",
		key: "1rz3zl"
	}],
	["path", {
		d: "M12 18V6",
		key: "zqpxq5"
	}],
	["path", {
		d: "M21 18h-4c0-4 4-3 4-6 0-1.5-2-2.5-4-1",
		key: "9jr5yi"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Italic = createLucideIcon("italic", [
	["line", {
		x1: "19",
		x2: "10",
		y1: "4",
		y2: "4",
		key: "15jd3p"
	}],
	["line", {
		x1: "14",
		x2: "5",
		y1: "20",
		y2: "20",
		key: "bu0au3"
	}],
	["line", {
		x1: "15",
		x2: "9",
		y1: "4",
		y2: "20",
		key: "uljnxc"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LayoutTemplate = createLucideIcon("layout-template", [
	["rect", {
		width: "18",
		height: "7",
		x: "3",
		y: "3",
		rx: "1",
		key: "f1a2em"
	}],
	["rect", {
		width: "9",
		height: "7",
		x: "3",
		y: "14",
		rx: "1",
		key: "jqznyg"
	}],
	["rect", {
		width: "5",
		height: "7",
		x: "16",
		y: "14",
		rx: "1",
		key: "q5h2i8"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ListOrdered = createLucideIcon("list-ordered", [
	["path", {
		d: "M11 5h10",
		key: "1cz7ny"
	}],
	["path", {
		d: "M11 12h10",
		key: "1438ji"
	}],
	["path", {
		d: "M11 19h10",
		key: "11t30w"
	}],
	["path", {
		d: "M4 4h1v5",
		key: "10yrso"
	}],
	["path", {
		d: "M4 9h2",
		key: "r1h2o0"
	}],
	["path", {
		d: "M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02",
		key: "xtkcd5"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var List = createLucideIcon("list", [
	["path", {
		d: "M3 5h.01",
		key: "18ugdj"
	}],
	["path", {
		d: "M3 12h.01",
		key: "nlz23k"
	}],
	["path", {
		d: "M3 19h.01",
		key: "noohij"
	}],
	["path", {
		d: "M8 5h13",
		key: "1pao27"
	}],
	["path", {
		d: "M8 12h13",
		key: "1za7za"
	}],
	["path", {
		d: "M8 19h13",
		key: "m83p4d"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageSquareText = createLucideIcon("message-square-text", [
	["path", {
		d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
		key: "18887p"
	}],
	["path", {
		d: "M7 11h10",
		key: "1twpyw"
	}],
	["path", {
		d: "M7 15h6",
		key: "d9of3u"
	}],
	["path", {
		d: "M7 7h8",
		key: "af5zfr"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Pencil = createLucideIcon("pencil", [["path", {
	d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
	key: "1a8usu"
}], ["path", {
	d: "m15 5 4 4",
	key: "1mk7zo"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Table2 = createLucideIcon("table-2", [["path", {
	d: "M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18",
	key: "gugj83"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TextAlignCenter = createLucideIcon("text-align-center", [
	["path", {
		d: "M21 5H3",
		key: "1fi0y6"
	}],
	["path", {
		d: "M17 12H7",
		key: "16if0g"
	}],
	["path", {
		d: "M19 19H5",
		key: "vjpgq2"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TextAlignEnd = createLucideIcon("text-align-end", [
	["path", {
		d: "M21 5H3",
		key: "1fi0y6"
	}],
	["path", {
		d: "M21 12H9",
		key: "dn1m92"
	}],
	["path", {
		d: "M21 19H7",
		key: "4cu937"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TextAlignStart = createLucideIcon("text-align-start", [
	["path", {
		d: "M21 5H3",
		key: "1fi0y6"
	}],
	["path", {
		d: "M15 12H3",
		key: "6jk70r"
	}],
	["path", {
		d: "M17 19H3",
		key: "z6ezky"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Underline = createLucideIcon("underline", [["path", {
	d: "M6 4v6a6 6 0 0 0 12 0V4",
	key: "9kb039"
}], ["line", {
	x1: "4",
	x2: "20",
	y1: "20",
	y2: "20",
	key: "nun2al"
}]]);
// src/lib/documentStore.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function clamp(val, max) {
	return String(val || "").trim().slice(0, max);
}
/** Ensures `/docUsers/{uid}` root exists before subcollection writes (required by Firestore Master Gate). */
async function ensureDocWorkspaceRoot(user) {
	const path = `docUsers/${user.uid}`;
	try {
		const ref = doc(db, "docUsers", user.uid);
		if (!(await getDoc(ref)).exists()) await setDoc(ref, {
			ownerId: user.uid,
			displayName: clamp(user.displayName || user.email || "Metis User", 120),
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, path);
	}
}
async function syncDocumentMetaToCloud(user, item) {
	const path = `docUsers/${user.uid}/documents/${item.id}`;
	try {
		await ensureDocWorkspaceRoot(user);
		const ref = doc(db, "docUsers", user.uid, "documents", item.id);
		const existing = await getDoc(ref);
		const historyNotes = (item.history || []).slice(0, 25).map((h) => clamp(h.note, 280)).filter(Boolean);
		if (!existing.exists()) await setDoc(ref, {
			ownerId: user.uid,
			name: clamp(item.name, 200) || "Metis Document",
			format: item.format,
			mimeType: clamp(item.mimeType, 140) || "application/octet-stream",
			sizeBytes: Math.max(0, Math.min(0x6400000, Math.round(item.sizeBytes || 0))),
			folderId: clamp(item.folderId, 128) || "folder_general",
			sourceType: item.sourceType,
			summary: clamp(item.summary, 2e3),
			serverFileId: clamp(item.id, 128),
			historyNotes,
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		});
		else await updateDoc(ref, {
			name: clamp(item.name, 200) || "Metis Document",
			folderId: clamp(item.folderId, 128) || "folder_general",
			summary: clamp(item.summary, 2e3),
			sizeBytes: Math.max(0, Math.min(0x6400000, Math.round(item.sizeBytes || 0))),
			serverFileId: clamp(item.id, 128),
			historyNotes,
			updatedAt: serverTimestamp()
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, path);
	}
}
async function deleteCloudDocumentMeta(user, docId) {
	const path = `docUsers/${user.uid}/documents/${docId}`;
	try {
		await deleteDoc(doc(db, "docUsers", user.uid, "documents", docId));
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, path);
	}
}
async function syncFolderToCloud(user, folder) {
	const path = `docUsers/${user.uid}/folders/${folder.id}`;
	try {
		await ensureDocWorkspaceRoot(user);
		const ref = doc(db, "docUsers", user.uid, "folders", folder.id);
		if (!(await getDoc(ref)).exists()) await setDoc(ref, {
			ownerId: user.uid,
			name: clamp(folder.name, 80) || "Folder",
			color: clamp(folder.color, 30) || "#1D4ED8",
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		});
		else await updateDoc(ref, {
			name: clamp(folder.name, 80) || "Folder",
			color: clamp(folder.color, 30) || "#1D4ED8",
			updatedAt: serverTimestamp()
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, path);
	}
}
// src/types/documents.ts
var DOCUMENT_STYLES = [
	"Professional",
	"Academic",
	"Corporate",
	"Minimal",
	"Creative",
	"Technical",
	"Research-oriented"
];
var ALL_FORMATS = [
	{
		id: "pdf",
		label: "PDF",
		group: "Core Office & PDF",
		desc: "Portable Document Format"
	},
	{
		id: "docx",
		label: "DOCX",
		group: "Core Office & PDF",
		desc: "Microsoft Word Document"
	},
	{
		id: "pptx",
		label: "PPTX",
		group: "Core Office & PDF",
		desc: "PowerPoint Presentation"
	},
	{
		id: "xlsx",
		label: "XLSX",
		group: "Core Office & PDF",
		desc: "Excel Workbook with Formulas"
	},
	{
		id: "txt",
		label: "TXT",
		group: "Web, Text & Data",
		desc: "Plain Text Document"
	},
	{
		id: "csv",
		label: "CSV",
		group: "Web, Text & Data",
		desc: "Comma-Separated Values"
	},
	{
		id: "rtf",
		label: "RTF",
		group: "Web, Text & Data",
		desc: "Rich Text Format"
	},
	{
		id: "md",
		label: "MD",
		group: "Web, Text & Data",
		desc: "Markdown Document"
	},
	{
		id: "html",
		label: "HTML",
		group: "Web, Text & Data",
		desc: "Styled Web Document"
	},
	{
		id: "json",
		label: "JSON",
		group: "Web, Text & Data",
		desc: "Structured JSON Data"
	},
	{
		id: "xml",
		label: "XML",
		group: "Web, Text & Data",
		desc: "Structured XML Document"
	},
	{
		id: "odt",
		label: "ODT",
		group: "OpenDocument",
		desc: "OpenDocument Text"
	},
	{
		id: "ods",
		label: "ODS",
		group: "OpenDocument",
		desc: "OpenDocument Spreadsheet"
	},
	{
		id: "odp",
		label: "ODP",
		group: "OpenDocument",
		desc: "OpenDocument Presentation"
	}
];
var DOCUMENT_TEMPLATES = [
	{
		id: "resume",
		name: "ATS-Friendly Resume",
		category: "Career",
		defaultFormat: "docx",
		style: "Professional",
		description: "Clean executive or technical resume with quantified achievements, skills matrix, and education.",
		fields: [
			{
				key: "fullName",
				label: "Full Name",
				placeholder: "Aarav Sharma"
			},
			{
				key: "targetRole",
				label: "Target Role",
				placeholder: "Senior Full-Stack AI Engineer"
			},
			{
				key: "experience",
				label: "Key Experience & Achievements",
				placeholder: "5 years building React/Node/Python apps, led 4-person team, reduced latency by 45%...",
				multiline: true
			},
			{
				key: "skills",
				label: "Core Skills & Education",
				placeholder: "TypeScript, Python, PyTorch, Cloud Architecture, B.Tech Computer Science"
			}
		],
		buildPrompt: (v) => `Create an ATS-friendly professional resume in DOCX format for ${v.fullName || "the candidate"} targeting ${v.targetRole || "a senior role"}. Include contact header, executive summary, core technical skills table, quantified professional experience (${v.experience || "relevant industry projects"}), and education (${v.skills || "relevant degrees and skills"}).`
	},
	{
		id: "cover_letter",
		name: "Cover Letter",
		category: "Career",
		defaultFormat: "docx",
		style: "Professional",
		description: "Persuasive tailored cover letter aligning your impact with the hiring team's priorities.",
		fields: [
			{
				key: "applicant",
				label: "Your Name",
				placeholder: "Priya Verma"
			},
			{
				key: "companyRole",
				label: "Company & Role",
				placeholder: "Product Manager at Horizon Labs"
			},
			{
				key: "highlights",
				label: "Key Highlights to Emphasize",
				placeholder: "Shipped mobile onboarding that lifted retention 22%, cross-functional leadership",
				multiline: true
			}
		],
		buildPrompt: (v) => `Write a polished, persuasive cover letter for ${v.applicant || "the applicant"} applying for ${v.companyRole || "the target role"}. Emphasize these achievements: ${v.highlights || "measurable product impact and leadership"}.`
	},
	{
		id: "research_paper",
		name: "Research Paper",
		category: "Academic",
		defaultFormat: "pdf",
		style: "Research-oriented",
		description: "Structured academic paper with Abstract, Literature Review, Methodology, Analysis Tables, and References.",
		fields: [{
			key: "topic",
			label: "Research Topic",
			placeholder: "Agentic AI Systems in Enterprise Workflow Automation"
		}, {
			key: "scope",
			label: "Research Focus / Hypothesis",
			placeholder: "Evaluate multi-agent reliability, latency trade-offs, and human-in-the-loop safeguards",
			multiline: true
		}],
		buildPrompt: (v) => `Create a rigorous academic research paper on "${v.topic || "Agentic AI"}". Scope & research questions: ${v.scope || "Comprehensive survey, methodology, comparative benchmarks table, limitations, and future directions"}. Include Abstract, Introduction, Literature Review, Methodology, Comparative Evaluation Table, Discussion, Conclusion, and References.`
	},
	{
		id: "college_assignment",
		name: "College Assignment",
		category: "Academic",
		defaultFormat: "docx",
		style: "Academic",
		description: "Well-organized coursework submission with clear explanations, diagrams, and worked examples.",
		fields: [
			{
				key: "course",
				label: "Subject / Course",
				placeholder: "CS-402 Machine Learning"
			},
			{
				key: "topic",
				label: "Assignment Prompt",
				placeholder: "Compare Supervised, Unsupervised, and Reinforcement Learning with real-world case studies",
				multiline: true
			},
			{
				key: "student",
				label: "Student Name / Roll No.",
				placeholder: "Rohan Mehta · Roll 21CS048"
			}
		],
		buildPrompt: (v) => `Create a high-scoring college assignment for course "${v.course || "Computer Science"}" by ${v.student || "Student"}. Topic: ${v.topic || "Machine Learning fundamentals"}. Include clear theoretical explanations, comparison tables, process flow diagrams, worked examples, and conclusion.`
	},
	{
		id: "project_report",
		name: "Project Report",
		category: "Engineering & Academic",
		defaultFormat: "pdf",
		style: "Technical",
		description: "End-to-end project report with architecture flow, system design, testing metrics, and outcomes.",
		fields: [{
			key: "projectName",
			label: "Project Title",
			placeholder: "Smart Urban Traffic Optimization Platform"
		}, {
			key: "stack",
			label: "Technology Stack & Scope",
			placeholder: "React, Node.js, Computer Vision, Edge IoT sensors, real-time analytics",
			multiline: true
		}],
		buildPrompt: (v) => `Create a comprehensive technical project report for "${v.projectName || "Software Engineering Project"}". Technology stack and goals: ${v.stack || "Full-stack system design"}. Include Executive Summary, Problem Statement, System Architecture Diagram, Module Breakdown, Testing & Performance Table, Challenges, and Future Scope.`
	},
	{
		id: "business_proposal",
		name: "Business Proposal",
		category: "Business",
		defaultFormat: "pdf",
		style: "Corporate",
		description: "Client-ready proposal featuring problem framing, proposed solution, timeline, and pricing table.",
		fields: [{
			key: "client",
			label: "Client / Target Organization",
			placeholder: "Meridian Logistics Group"
		}, {
			key: "offering",
			label: "Proposed Solution & Pricing Scope",
			placeholder: "AI demand forecasting dashboard, 12-week rollout, $45,000 fixed milestone pricing",
			multiline: true
		}],
		buildPrompt: (v) => `Create a compelling corporate business proposal for ${v.client || "a prospective client"}. Solution & commercial terms: ${v.offering || "Digital transformation engagement with milestones, deliverables, and transparent pricing table"}.`
	},
	{
		id: "meeting_minutes",
		name: "Meeting Minutes",
		category: "Operations",
		defaultFormat: "docx",
		style: "Minimal",
		description: "Structured record of attendees, decisions made, action owners, and target deadlines.",
		fields: [{
			key: "meeting",
			label: "Meeting Title & Date",
			placeholder: "Q4 Product Roadmap Review"
		}, {
			key: "notes",
			label: "Raw Discussion Notes",
			placeholder: "Agreed to launch mobile v2 by Nov 15; Sarah owns QA plan; DevOps to finalize CDN caching",
			multiline: true
		}],
		buildPrompt: (v) => `Create crisp, executive Meeting Minutes for "${v.meeting || "Team Sync"}". Convert these notes into Attendance, Agenda Summary, Key Decisions, Action Items Table (Owner, Task, Due Date, Status), and Next Meeting Date: ${v.notes || "Quarterly planning items"}.`
	},
	{
		id: "invoice",
		name: "Business Invoice",
		category: "Finance",
		defaultFormat: "pdf",
		style: "Minimal",
		description: "Clean itemized client invoice with line items, taxes, totals, and payment instructions.",
		fields: [
			{
				key: "vendor",
				label: "Your Business / Freelancer Name",
				placeholder: "Metis Digital Consulting"
			},
			{
				key: "client",
				label: "Bill To (Client Name)",
				placeholder: "Apex Retail Pvt. Ltd."
			},
			{
				key: "items",
				label: "Line Items & Amounts",
				placeholder: "UI/UX Architecture ($3,200), Backend API Integration ($4,800), Tax 18%",
				multiline: true
			}
		],
		buildPrompt: (v) => `Create a clean, formal business invoice from "${v.vendor || "Service Provider"}" billed to "${v.client || "Client"}". Include invoice number, issue/due dates, itemized services table with subtotals, tax calculation, grand total, and bank/UPI payment terms for: ${v.items || "Professional consulting services"}.`
	},
	{
		id: "financial_statement",
		name: "Financial Statement & Expense Tracker",
		category: "Finance",
		defaultFormat: "xlsx",
		style: "Corporate",
		description: "Multi-sheet Excel workbook with revenue, expenses, variance tracking, and live SUM/AVERAGE formulas.",
		fields: [{
			key: "entity",
			label: "Company / Personal Budget Name",
			placeholder: "FY 2026 Monthly Operating Budget"
		}, {
			key: "categories",
			label: "Key Categories / Currency",
			placeholder: "Revenue, Cloud Hosting, Payroll, Marketing, Operations in USD",
			multiline: true
		}],
		buildPrompt: (v) => `Create a professional Excel financial workbook for "${v.entity || "Monthly Financial Report"}". Categories & context: ${v.categories || "Monthly income, categorized expenses, net profit, and KPI summary"}. Include live Excel formulas (SUM, AVERAGE, variance formulas) across cleanly formatted sheets.`
	},
	{
		id: "project_documentation",
		name: "Project Documentation",
		category: "Engineering",
		defaultFormat: "md",
		style: "Technical",
		description: "Developer-ready architecture, setup guide, API reference, and deployment handbook.",
		fields: [{
			key: "project",
			label: "System / Repository Name",
			placeholder: "Atlas Payment Gateway API"
		}, {
			key: "details",
			label: "Key Modules & Endpoints",
			placeholder: "OAuth2 auth, webhook verification, ledger transactions, Docker deployment",
			multiline: true
		}],
		buildPrompt: (v) => `Write comprehensive developer Project Documentation for "${v.project || "Software Platform"}". Cover Architecture Overview, Getting Started, Environment Variables Table, Core API Reference with code examples, Security Considerations, and Deployment: ${v.details || "Modern web service"}.`
	},
	{
		id: "internship_report",
		name: "Internship Report",
		category: "Academic",
		defaultFormat: "pdf",
		style: "Academic",
		description: "University-ready internship report detailing company overview, weekly logs, deliverables, and learnings.",
		fields: [{
			key: "company",
			label: "Organization & Role",
			placeholder: "Data Science Intern at FinPulse Analytics"
		}, {
			key: "work",
			label: "Projects Completed & Learnings",
			placeholder: "Built churn prediction pipeline, SQL ETL dashboards, presented to VP of Analytics",
			multiline: true
		}],
		buildPrompt: (v) => `Create a complete formal Internship Report for "${v.company || "Summer Internship"}". Include Title Page, Acknowledgement, Executive Summary, Organization Profile, Roles & Weekly Milestone Table, Technical Deliverables (${v.work || "key contributions"}), Skills Gained, and Conclusion.`
	},
	{
		id: "presentation",
		name: "Executive Presentation Deck",
		category: "Presentations",
		defaultFormat: "pptx",
		style: "Corporate",
		description: "10-slide PowerPoint presentation with visual diagrams, data chart, comparison table, and speaker notes.",
		fields: [
			{
				key: "topic",
				label: "Presentation Topic",
				placeholder: "Enterprise AI Strategy for 2026"
			},
			{
				key: "audience",
				label: "Target Audience",
				placeholder: "Executive Leadership & Investors"
			},
			{
				key: "points",
				label: "Must-Include Themes",
				placeholder: "Market trends, ROI projections, 3-phase rollout roadmap, governance",
				multiline: true
			}
		],
		buildPrompt: (v) => `Create a polished 10-slide PowerPoint presentation on "${v.topic || "AI Innovation"}" for ${v.audience || "business stakeholders"}. Cover: ${v.points || "problem, solution, data chart, roadmap diagram, and executive call to action"}.`
	},
	{
		id: "study_notes",
		name: "Structured Study Notes",
		category: "Academic",
		defaultFormat: "pdf",
		style: "Minimal",
		description: "Revision-friendly study guide with concept summaries, comparison tables, and practice questions.",
		fields: [{
			key: "subject",
			label: "Topic / Exam Subject",
			placeholder: "Operating Systems — Concurrency & Deadlocks"
		}, {
			key: "chapters",
			label: "Key Subtopics",
			placeholder: "Mutexes, Semaphores, Banker's Algorithm, Deadlock Prevention vs Avoidance",
			multiline: true
		}],
		buildPrompt: (v) => `Create concise, high-retention Study Notes on "${v.subject || "Core Subject"}". Subtopics: ${v.chapters || "key definitions, formulas, comparison tables, memory mnemonics, and 5 exam practice questions with brief answers"}.`
	},
	{
		id: "technical_documentation",
		name: "Technical Specification (RFC)",
		category: "Engineering",
		defaultFormat: "docx",
		style: "Technical",
		description: "Formal engineering design doc with requirements, data models, failure modes, and rollout plan.",
		fields: [{
			key: "system",
			label: "Feature / System Title",
			placeholder: "Multi-Region Document Indexing Pipeline"
		}, {
			key: "requirements",
			label: "Functional & Non-Functional Requirements",
			placeholder: "99.95% SLA, <250ms p95 search latency, encryption at rest, zero-downtime migration",
			multiline: true
		}],
		buildPrompt: (v) => `Write a formal Technical Specification (RFC) for "${v.system || "Distributed System"}". Requirements & constraints: ${v.requirements || "scalability, reliability, security, and observability"}. Include Context, Goals/Non-Goals, Architecture Flow Diagram, Data Schema Table, Failure Mode Analysis, Security Review, and Rollout Milestones.`
	}
];
// src/components/documents/DocumentCreatorAndPptxViews.tsx
var import_jsx_runtime = require_jsx_runtime();
var CREATOR_EXAMPLES = [
	{
		label: "Research Report (PDF)",
		format: "pdf",
		style: "Research-oriented",
		prompt: "Create a detailed research report on Agentic AI architectures, including an executive summary, comparison table of multi-agent frameworks, architecture flow diagram, evaluation challenges, and strategic recommendations."
	},
	{
		label: "ATS Resume (DOCX)",
		format: "docx",
		style: "Professional",
		prompt: "Create an ATS-friendly Senior Software Engineer resume in Word format with a strong executive summary, technical skills matrix, quantified project achievements, and education section."
	},
	{
		label: "Expense Tracker (XLSX)",
		format: "xlsx",
		style: "Corporate",
		prompt: "Create an Excel spreadsheet for tracking monthly household and business expenses across 12 categories with Budget vs Actual columns, variance, and live SUM and AVERAGE formulas."
	},
	{
		label: "Startup Proposal (PDF)",
		format: "pdf",
		style: "Corporate",
		prompt: "Create a client-ready business proposal for an AI customer operations platform including problem analysis, 12-week rollout timeline, milestone table, and pricing tiers."
	}
];
function DocumentCreatorView({ initialFormat = "auto", initialPrompt = "", onCreated, onPreview, onEditDoc }) {
	const [prompt, setPrompt] = (0, import_react.useState)(initialPrompt);
	const [format, setFormat] = (0, import_react.useState)(initialFormat);
	const [style, setStyle] = (0, import_react.useState)("Professional");
	const [targetLength, setTargetLength] = (0, import_react.useState)("standard");
	const [fileName, setFileName] = (0, import_react.useState)("");
	const [includeCoverPage, setIncludeCoverPage] = (0, import_react.useState)(true);
	const [includeToc, setIncludeToc] = (0, import_react.useState)(true);
	const [headerText, setHeaderText] = (0, import_react.useState)("");
	const [footerText, setFooterText] = (0, import_react.useState)("");
	const [watermark, setWatermark] = (0, import_react.useState)("");
	const [sourceFile, setSourceFile] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [resultDoc, setResultDoc] = (0, import_react.useState)(null);
	const [resultMsg, setResultMsg] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setFormat(initialFormat);
	}, [initialFormat]);
	(0, import_react.useEffect)(() => {
		if (initialPrompt) setPrompt(initialPrompt);
	}, [initialPrompt]);
	const handleGenerate = async () => {
		if (!prompt.trim() && !sourceFile) {
			setError("Describe the document you want Metis to create.");
			return;
		}
		setLoading(true);
		setError(null);
		setResultDoc(null);
		try {
			const res = await createAiDocument({
				prompt: prompt.trim(),
				format,
				style,
				targetLength,
				fileName: fileName.trim() || void 0,
				includeCoverPage,
				includeToc,
				headerText: headerText.trim() || void 0,
				footerText: footerText.trim() || void 0,
				watermark: watermark.trim() || void 0,
				sourceFile
			});
			setResultDoc(res.document);
			setResultMsg(res.message);
			onCreated(res.document);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to generate document.");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-xl font-bold text-slate-900 dark:text-white",
				children: "AI Document Creator"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-slate-500 dark:text-slate-400 mt-1",
				children: "Describe any report, spreadsheet, resume, invoice, assignment, or technical specification — Metis builds the real formatted file."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: CREATOR_EXAMPLES.map((ex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setPrompt(ex.prompt);
						setFormat(ex.format);
						setStyle(ex.style);
					},
					className: "px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#1D4ED8] dark:hover:border-cyan-400 transition-colors cursor-pointer",
					children: ex.label
				}, ex.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5",
						children: "What would you like to create?"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 4,
						value: prompt,
						onChange: (e) => setPrompt(e.target.value),
						placeholder: "Example: Create a comprehensive business proposal for a sustainable packaging startup with pricing table and rollout milestones in PDF format...",
						className: "w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/40 resize-y"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5",
								children: "Output File Format"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: format,
								onChange: (e) => setFormat(e.target.value),
								className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-sm text-slate-900 dark:text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "auto",
									children: "Auto-detect from prompt"
								}), ALL_FORMATS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: f.id,
									children: [
										f.label,
										" — ",
										f.desc
									]
								}, f.id))]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5",
								children: "Document Style"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: style,
								onChange: (e) => setStyle(e.target.value),
								className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-sm text-slate-900 dark:text-white",
								children: DOCUMENT_STYLES.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: st,
									children: st
								}, st))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5",
								children: "Content Depth"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: targetLength,
								onChange: (e) => setTargetLength(e.target.value),
								className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-sm text-slate-900 dark:text-white",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "concise",
										children: "Concise (Executive Brief)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "standard",
										children: "Standard (Structured Multi-Section)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "comprehensive",
										children: "Comprehensive (Deep Report / Long-Form)"
									})
								]
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1",
								children: "Custom File Name (optional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: fileName,
								onChange: (e) => setFileName(e.target.value),
								placeholder: "Auto-titled by AI",
								className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-xs text-slate-900 dark:text-white"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1",
								children: "Header / Footer Label (optional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: headerText,
								onChange: (e) => {
									setHeaderText(e.target.value);
									setFooterText(e.target.value);
								},
								placeholder: "e.g., Q4 Strategy Brief · Confidential",
								className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-xs text-slate-900 dark:text-white"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1",
								children: "PDF Watermark (optional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: watermark,
								onChange: (e) => setWatermark(e.target.value),
								placeholder: "e.g., DRAFT or CONFIDENTIAL",
								className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-xs text-slate-900 dark:text-white"
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-4 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-4 text-xs text-slate-700 dark:text-slate-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: includeCoverPage,
										onChange: (e) => setIncludeCoverPage(e.target.checked),
										className: "accent-[#1D4ED8]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Include Title / Cover Page" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: includeToc,
										onChange: (e) => setIncludeToc(e.target.checked),
										className: "accent-[#1D4ED8]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Automatic Table of Contents" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex items-center gap-1.5 text-[#1D4ED8] dark:text-cyan-400 font-medium cursor-pointer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sourceFile ? sourceFile.name : "Attach Reference File" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											className: "hidden",
											onChange: (e) => setSourceFile(e.target.files?.[0] || null)
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: loading,
							onClick: handleGenerate,
							className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-50 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer",
							children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Building File…" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Generate Document" })] })
						})]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-xs text-red-700 dark:text-red-300",
						children: error
					}),
					resultDoc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 flex flex-wrap items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-emerald-900 dark:text-emerald-100 truncate",
									children: resultDoc.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-emerald-700 dark:text-emerald-300 font-mono tabular-nums",
									children: [
										resultMsg,
										" · ",
										formatFileSize(resultDoc.sizeBytes)
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onPreview(resultDoc),
									className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-800 text-xs font-medium text-emerald-900 dark:text-emerald-200 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Preview" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onEditDoc(resultDoc),
									className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => triggerDocumentDownload(resultDoc),
									className: "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Download ", resultDoc.format.toUpperCase()] })]
								})
							]
						})]
					})
				]
			})
		]
	});
}
var PPTX_STYLES = [
	"Corporate",
	"Educational",
	"Technology",
	"Startup pitch",
	"Research",
	"Minimalist",
	"Creative"
];
var PPTX_THEMES = [
	"Royal Blue",
	"Dark Tech",
	"Corporate Slate",
	"Emerald Research",
	"Minimalist"
];
function PresentationDesignerView({ sessions, onCreated, onPreview }) {
	const [topic, setTopic] = (0, import_react.useState)("");
	const [slideCount, setSlideCount] = (0, import_react.useState)(10);
	const [audience, setAudience] = (0, import_react.useState)("Executive & Technical Audience");
	const [style, setStyle] = (0, import_react.useState)("Technology");
	const [contentDepth, setContentDepth] = (0, import_react.useState)("Detailed");
	const [colorScheme, setColorScheme] = (0, import_react.useState)("Royal Blue");
	const [format, setFormat] = (0, import_react.useState)("pptx");
	const [sourceFile, setSourceFile] = (0, import_react.useState)(null);
	const [selectedSessionId, setSelectedSessionId] = (0, import_react.useState)("");
	const [generating, setGenerating] = (0, import_react.useState)(false);
	const [editingSlide, setEditingSlide] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [activeDoc, setActiveDoc] = (0, import_react.useState)(null);
	const [deck, setDeck] = (0, import_react.useState)(null);
	const [selectedSlideIdx, setSelectedSlideIdx] = (0, import_react.useState)(0);
	const [slideInstruction, setSlideInstruction] = (0, import_react.useState)("");
	const [statusMsg, setStatusMsg] = (0, import_react.useState)(null);
	const handleGenerateDeck = async () => {
		const selectedChat = sessions.find((s) => s.id === selectedSessionId);
		if (!topic.trim() && !sourceFile && !selectedChat) {
			setError("Enter a presentation topic, upload a source file, or select a Metis conversation.");
			return;
		}
		setGenerating(true);
		setError(null);
		setStatusMsg(null);
		try {
			const chatContext = selectedChat ? selectedChat.messages.map((m) => `${m.role === "user" ? "User" : "Metis"}: ${m.text}`).join("\n\n") : void 0;
			const res = await createAiDocument({
				prompt: topic.trim() || (selectedChat ? `Create a clear presentation deck based on the conversation "${selectedChat.title}".` : "Create a structured presentation from the uploaded document."),
				format,
				style,
				slideCount,
				audience,
				contentDepth,
				colorScheme,
				sourceFile,
				sourceContext: chatContext
			});
			setActiveDoc(res.document);
			if (res.deckSpec) {
				setDeck(res.deckSpec);
				setSelectedSlideIdx(0);
			}
			setStatusMsg(res.message);
			onCreated(res.document);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Presentation generation failed.");
		} finally {
			setGenerating(false);
		}
	};
	const handleSlideAction = async (action) => {
		if (!activeDoc || !deck) return;
		if ((action === "edit" || action === "add-slide") && !slideInstruction.trim()) {
			setError("Enter an instruction for the slide (e.g., 'Replace the paragraph with a 4-step architecture diagram').");
			return;
		}
		setEditingSlide(true);
		setError(null);
		try {
			const res = await editPresentationSlide({
				docId: activeDoc.id,
				slideNumber: selectedSlideIdx + 1,
				instruction: slideInstruction.trim(),
				action
			});
			if (action === "export-pdf") {
				setStatusMsg(res.changeSummary);
				onCreated(res.document);
				triggerDocumentDownload(res.document);
			} else {
				setActiveDoc(res.document);
				setDeck(res.deckSpec);
				setStatusMsg(res.changeSummary);
				setSlideInstruction("");
				if (action === "delete") setSelectedSlideIdx((i) => Math.max(0, Math.min(i, res.deckSpec.slides.length - 1)));
				else if (action === "move-up") setSelectedSlideIdx((i) => Math.max(0, i - 1));
				else if (action === "move-down") setSelectedSlideIdx((i) => Math.min(res.deckSpec.slides.length - 1, i + 1));
				else if (action === "add-slide") setSelectedSlideIdx((i) => Math.min(res.deckSpec.slides.length - 1, i + 1));
				onCreated(res.document);
			}
		} catch (err) {
			setError(err instanceof Error ? err.message : "Slide edit failed.");
		} finally {
			setEditingSlide(false);
		}
	};
	const currentSlide = deck?.slides[selectedSlideIdx];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-xl font-bold text-slate-900 dark:text-white",
				children: "AI PowerPoint Designer"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-slate-500 dark:text-slate-400 mt-1",
				children: "Generate structured presentations from prompts, PDFs, Word docs, or Metis chats — then refine any individual slide using natural language."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5",
						children: "Presentation Topic & Brief"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 3,
						value: topic,
						onChange: (e) => setTopic(e.target.value),
						placeholder: "Example: Artificial Intelligence in Modern Healthcare — market growth chart, clinical workflow diagram, safety governance table, and 2026 roadmap...",
						className: "w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/40"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1",
								children: [
									"Slides (",
									slideCount,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 4,
								max: 24,
								value: slideCount,
								onChange: (e) => setSlideCount(Math.max(4, Math.min(24, Number(e.target.value) || 10))),
								className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-xs font-mono tabular-nums"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1",
								children: "Design Style"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: style,
								onChange: (e) => setStyle(e.target.value),
								className: "w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-xs",
								children: PPTX_STYLES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: s,
									children: s
								}, s))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1",
								children: "Color Scheme"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: colorScheme,
								onChange: (e) => setColorScheme(e.target.value),
								className: "w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-xs",
								children: PPTX_THEMES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c,
									children: c
								}, c))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1",
								children: "Content Depth"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: contentDepth,
								onChange: (e) => setContentDepth(e.target.value),
								className: "w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Concise",
										children: "Concise"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Detailed",
										children: "Detailed"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Executive Deep Dive",
										children: "Deep Dive"
									})
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1",
								children: "Target Audience"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: audience,
								onChange: (e) => setAudience(e.target.value),
								className: "w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1",
								children: "Format"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: format,
								onChange: (e) => setFormat(e.target.value),
								className: "w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "pptx",
									children: "PowerPoint (.pptx)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "odp",
									children: "OpenDocument (.odp)"
								})]
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#1D4ED8] cursor-pointer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5 text-[#1D4ED8] dark:text-cyan-400" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sourceFile ? sourceFile.name : "Import PDF / Word / PPTX" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: ".pdf,.docx,.pptx,.txt,.md",
										className: "hidden",
										onChange: (e) => setSourceFile(e.target.files?.[0] || null)
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: selectedSessionId,
								onChange: (e) => setSelectedSessionId(e.target.value),
								className: "px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-xs max-w-[240px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Or build from a Metis Chat…"
								}), sessions.filter((s) => s.messages.length > 0).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: s.id,
									children: [
										s.title,
										" (",
										s.messages.length,
										" msgs)"
									]
								}, s.id))]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: generating,
							onClick: handleGenerateDeck,
							className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-50 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer",
							children: generating ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Designing ",
								slideCount,
								" Slides…"
							] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presentation, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Generate Presentation" })] })
						})]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-xs text-red-700 dark:text-red-300",
						children: error
					}),
					statusMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-3 rounded-lg bg-cyan-50 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-900/50 text-xs text-cyan-900 dark:text-cyan-200",
						children: statusMsg
					})
				]
			}),
			deck && activeDoc && currentSlide && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-4 gap-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-3 space-y-2 max-h-[540px] overflow-y-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-1 pb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono",
							children: [
								"Slides (",
								deck.slides.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: editingSlide || selectedSlideIdx === 0,
									onClick: () => handleSlideAction("move-up"),
									"aria-label": "Move slide up",
									className: "p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "w-3.5 h-3.5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: editingSlide || selectedSlideIdx >= deck.slides.length - 1,
									onClick: () => handleSlideAction("move-down"),
									"aria-label": "Move slide down",
									className: "p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "w-3.5 h-3.5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: editingSlide || deck.slides.length <= 2,
									onClick: () => handleSlideAction("delete"),
									"aria-label": "Delete slide",
									className: "p-1 rounded text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-35 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
								})
							]
						})]
					}), deck.slides.map((sl, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSelectedSlideIdx(i),
						className: `w-full text-left p-2.5 rounded-lg border text-xs transition-colors cursor-pointer ${selectedSlideIdx === i ? "bg-[#1D4ED8]/10 dark:bg-[#1D4ED8]/25 border-[#1D4ED8] text-[#1D4ED8] dark:text-cyan-200" : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/40"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-[10px] opacity-70",
							children: [
								"Slide ",
								i + 1,
								" · ",
								sl.layout
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold truncate mt-0.5",
							children: sl.title
						})]
					}, `${sl.slideNumber}-${sl.title}`))]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-3 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: selectedSlideIdx === 0,
										onClick: () => setSelectedSlideIdx((i) => Math.max(0, i - 1)),
										className: "p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400",
										children: [
											"Slide ",
											selectedSlideIdx + 1,
											" / ",
											deck.slides.length
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: selectedSlideIdx >= deck.slides.length - 1,
										onClick: () => setSelectedSlideIdx((i) => Math.min(deck.slides.length - 1, i + 1)),
										className: "p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onPreview(activeDoc),
										className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Full Preview" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: editingSlide,
										onClick: () => handleSlideAction("export-pdf"),
										className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePlus2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export PDF" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => triggerDocumentDownload(activeDoc),
										className: "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Download ", activeDoc.format.toUpperCase()] })]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `aspect-video rounded-xl border p-6 sm:p-8 flex flex-col justify-between overflow-y-auto ${currentSlide.layout === "title" || currentSlide.layout === "conclusion" ? "bg-[#0F2557] text-white border-[#1D4ED8]/40" : "bg-white dark:bg-[#111827] text-slate-900 dark:text-white border-slate-200 dark:border-slate-800"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-mono text-cyan-500 mb-1.5",
									children: [
										"Slide ",
										currentSlide.slideNumber,
										" · ",
										currentSlide.layout.replace("_", " ")
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xl sm:text-2xl font-bold",
									children: currentSlide.title
								}),
								currentSlide.subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm opacity-80 mt-1",
									children: currentSlide.subtitle
								}),
								currentSlide.diagramSteps && currentSlide.diagramSteps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap items-center gap-2 mt-4",
									children: currentSlide.diagramSteps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-3 py-2 rounded-lg bg-[#1D4ED8]/10 dark:bg-cyan-500/15 border border-[#1D4ED8]/30 text-xs font-semibold",
											children: [
												i + 1,
												". ",
												step
											]
										}), i < currentSlide.diagramSteps.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-cyan-500 font-bold",
											children: "→"
										})]
									}, i))
								}),
								currentSlide.chart && currentSlide.chart.labels?.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-semibold opacity-80",
										children: [
											currentSlide.chart.title || currentSlide.chart.seriesName,
											" (",
											currentSlide.chart.type,
											" chart)"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-1.5",
										children: currentSlide.chart.labels.map((lbl, idx) => {
											const val = Number(currentSlide.chart.values[idx]) || 0;
											const max = Math.max(1, ...currentSlide.chart.values.map((v) => Number(v) || 0));
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3 text-xs",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "w-28 truncate",
														children: lbl
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex-1 h-2.5 rounded bg-slate-200/70 dark:bg-slate-800 overflow-hidden",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "h-full bg-[#1D4ED8] dark:bg-cyan-400",
															style: { width: `${Math.max(4, val / max * 100)}%` }
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "w-12 text-right font-mono tabular-nums",
														children: val
													})
												]
											}, lbl);
										})
									})]
								}),
								currentSlide.table && currentSlide.table.headers?.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto mt-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-xs border-collapse",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
											className: "bg-[#1D4ED8] text-white",
											children: currentSlide.table.headers.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-2.5 py-1.5 text-left",
												children: h
											}, i))
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: currentSlide.table.rows.map((r, ri) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
											className: "border-b border-slate-200 dark:border-slate-700",
											children: r.map((c, ci) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-2.5 py-1.5",
												children: c
											}, ci))
										}, ri)) })]
									})
								}),
								currentSlide.bullets && currentSlide.bullets.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-4 space-y-1.5 text-sm list-disc pl-5",
									children: currentSlide.bullets.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: b }, i))
								})
							] }), currentSlide.speakerNotes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 pt-3 border-t border-slate-400/20 text-xs opacity-80",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: "Speaker Notes: "
								}), currentSlide.speakerNotes]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-4 space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
								children: [
									"Edit Slide ",
									selectedSlideIdx + 1,
									" with Natural Language"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: slideInstruction,
										onChange: (e) => setSlideInstruction(e.target.value),
										placeholder: "e.g., Make this slide more visual and replace the bullets with a 4-step process diagram...",
										className: "flex-1 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-xs sm:text-sm"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: editingSlide,
										onClick: () => handleSlideAction("edit"),
										className: "inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-50 text-white text-xs font-semibold whitespace-nowrap cursor-pointer",
										children: [editingSlide ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Update Slide" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: editingSlide,
										onClick: () => handleSlideAction("add-slide"),
										className: "inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Insert New Slide" })]
									})
								]
							})]
						})
					]
				})]
			})
		]
	});
}
function TemplatesLibraryView({ initialTemplateId, onCreated, onPreview }) {
	const [category, setCategory] = (0, import_react.useState)("All");
	const [selected, setSelected] = (0, import_react.useState)(() => initialTemplateId ? DOCUMENT_TEMPLATES.find((t) => t.id === initialTemplateId) || null : null);
	const [values, setValues] = (0, import_react.useState)({});
	const [format, setFormat] = (0, import_react.useState)("pdf");
	const [generating, setGenerating] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [generatedDoc, setGeneratedDoc] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (initialTemplateId) {
			const found = DOCUMENT_TEMPLATES.find((t) => t.id === initialTemplateId) || null;
			if (found) {
				setSelected(found);
				setFormat(found.defaultFormat);
				setValues({});
				setGeneratedDoc(null);
			}
		}
	}, [initialTemplateId]);
	const categories = ["All", ...Array.from(new Set(DOCUMENT_TEMPLATES.map((t) => t.category)))];
	const filtered = category === "All" ? DOCUMENT_TEMPLATES : DOCUMENT_TEMPLATES.filter((t) => t.category === category);
	const handleOpenTemplate = (tpl) => {
		setSelected(tpl);
		setFormat(tpl.defaultFormat);
		setValues({});
		setGeneratedDoc(null);
		setError(null);
	};
	const handleGenerateFromTemplate = async () => {
		if (!selected) return;
		setGenerating(true);
		setError(null);
		try {
			const builtPrompt = selected.buildPrompt(values);
			const res = await createAiDocument({
				prompt: builtPrompt,
				format,
				style: selected.style,
				templateId: selected.id,
				includeCoverPage: format === "pdf" || format === "docx",
				includeToc: selected.id === "research_paper" || selected.id === "project_report" || selected.id === "internship_report"
			});
			setGeneratedDoc(res.document);
			onCreated(res.document);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Template generation failed.");
		} finally {
			setGenerating(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-bold text-slate-900 dark:text-white",
					children: "Document Templates"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-slate-500 dark:text-slate-400 mt-1",
					children: [
						"Customize any of ",
						DOCUMENT_TEMPLATES.length,
						" ready-made professional templates and generate a real downloadable file."
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1.5",
					children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setCategory(cat),
						className: `px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${category === cat ? "bg-[#1D4ED8] text-white" : "bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"}`,
						children: cat
					}, cat))
				})]
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl bg-white dark:bg-[#111827] border border-[#1D4ED8]/40 dark:border-cyan-500/40 p-5 sm:p-6 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-medium text-[#1D4ED8] dark:text-cyan-400",
								children: [
									selected.category,
									" · ",
									selected.style,
									" style"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-lg font-bold text-slate-900 dark:text-white",
								children: ["Customize: ", selected.name]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
								children: selected.description
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSelected(null),
							className: "text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer",
							children: "Close"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: selected.fields.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: f.multiline ? "sm:col-span-2" : "",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1",
								children: f.label
							}), f.multiline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 3,
								value: values[f.key] || "",
								onChange: (e) => setValues((p) => ({
									...p,
									[f.key]: e.target.value
								})),
								placeholder: f.placeholder,
								className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-sm"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: values[f.key] || "",
								onChange: (e) => setValues((p) => ({
									...p,
									[f.key]: e.target.value
								})),
								placeholder: f.placeholder,
								className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-sm"
							})]
						}, f.key))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium text-slate-600 dark:text-slate-400",
								children: "Format:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: format,
								onChange: (e) => setFormat(e.target.value),
								className: "px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1322] text-xs",
								children: ALL_FORMATS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: f.id,
									children: f.label
								}, f.id))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: generating,
							onClick: handleGenerateFromTemplate,
							className: "inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-50 text-white text-xs sm:text-sm font-semibold cursor-pointer",
							children: generating ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Generating ",
								format.toUpperCase(),
								"…"
							] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Generate from Template" })] })
						})]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-red-600 dark:text-red-400",
						children: error
					}),
					generatedDoc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs sm:text-sm font-semibold text-emerald-900 dark:text-emerald-200",
							children: ["Created: ", generatedDoc.name]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onPreview(generatedDoc),
								className: "px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-emerald-300 text-xs font-medium cursor-pointer",
								children: "Preview"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => triggerDocumentDownload(generatedDoc),
								className: "px-3.5 py-1.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer",
								children: "Download"
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
				children: filtered.map((tpl) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-[#1D4ED8] dark:hover:border-cyan-400/60 transition-colors flex flex-col justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs text-slate-500 dark:text-slate-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tpl.category }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono font-semibold text-[#1D4ED8] dark:text-cyan-400",
									children: tpl.defaultFormat.toUpperCase()
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-semibold text-slate-900 dark:text-white",
								children: tpl.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400 leading-relaxed",
								children: tpl.description
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => handleOpenTemplate(tpl),
						className: "w-full py-2 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-[#1D4ED8] hover:text-white text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer",
						children: "Customize & Generate"
					})]
				}, tpl.id))
			})
		]
	});
}
// src/components/documents/DocumentDashboardView.tsx
function DocumentDashboardView({ documents, onNavigate, onPreview, onEditDoc, onPickTemplate }) {
	const recentDocs = documents.slice(0, 6);
	const historyEvents = documents.flatMap((doc) => (doc.history || []).slice(0, 2).map((h) => ({
		docId: doc.id,
		docName: doc.name,
		format: doc.format,
		timestamp: h.timestamp,
		note: h.note,
		doc
	}))).sort((a, b) => b.timestamp - a.timestamp).slice(0, 8);
	const mainActions = [
		{
			title: "Create Document",
			desc: "Generate PDF, DOCX, Markdown, HTML, RTF, or ODT from natural language.",
			icon: FileText,
			onClick: () => onNavigate("create", "pdf")
		},
		{
			title: "Edit Document",
			desc: "AI-guided editing, rich-text layout studio, and full PDF toolkit.",
			icon: PenLine,
			onClick: () => onNavigate("edit")
		},
		{
			title: "Convert File",
			desc: "Convert PDF, DOCX, PPTX, XLSX, CSV, HTML, Images, and OpenDocument.",
			icon: RefreshCw,
			onClick: () => onNavigate("convert")
		},
		{
			title: "Create Presentation",
			desc: "Build styled PowerPoint decks with charts, diagrams, and speaker notes.",
			icon: Presentation,
			onClick: () => onNavigate("presentation")
		},
		{
			title: "Create Spreadsheet",
			desc: "Generate Excel workbooks with structured tables and live formulas.",
			icon: FileSpreadsheet,
			onClick: () => onNavigate("create", "xlsx")
		},
		{
			title: "Chat to PDF",
			desc: "Export entire Metis conversations into PDF, DOCX, Markdown, or HTML.",
			icon: MessageSquareText,
			onClick: () => onNavigate("chat-export")
		},
		{
			title: "Analyze Document",
			desc: "Summarize long PDFs, extract tables, compare files, and ask Q&A.",
			icon: FileSearch,
			onClick: () => onNavigate("analyze")
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-xl border border-[#1D4ED8]/20 dark:border-cyan-500/20 bg-gradient-to-br from-[#0F2557] via-[#1D4ED8] to-[#0E7490] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold tracking-wider text-cyan-200",
							children: "Create. Edit. Convert. Organize."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl sm:text-3xl font-bold tracking-tight text-balance",
							children: "METIS DOCUMENT STUDIO"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm sm:text-base text-blue-100 leading-relaxed",
							children: "Your Ideas. Your Documents. Created by AI. Generate real PDFs, Word documents, PowerPoint decks, and formula-powered Excel workbooks in one workspace."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2.5 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onNavigate("assistant"),
						className: "inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#1D4ED8] hover:bg-blue-50 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open AI Assistant" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onNavigate("documents"),
						className: "inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 text-white border border-white/25 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"My Documents (",
							documents.length,
							")"
						] })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold text-slate-900 dark:text-white",
						children: "Core Document Workflows"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-slate-500 dark:text-slate-400",
						children: "14 supported file formats"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5",
					children: mainActions.map((act) => {
						const Icon = act.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: act.onClick,
							className: "group text-left p-4 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-[#1D4ED8] dark:hover:border-cyan-400/60 transition-colors flex flex-col justify-between gap-4 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-lg bg-[#1D4ED8]/10 dark:bg-[#1D4ED8]/20 text-[#1D4ED8] dark:text-cyan-300 flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#1D4ED8] dark:group-hover:text-cyan-300 transition-colors",
									children: act.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed",
									children: act.desc
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] dark:text-cyan-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" })]
							})]
						}, act.title);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-2 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold text-slate-900 dark:text-white",
							children: "Recent Documents"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigate("documents"),
							className: "text-xs font-medium text-[#1D4ED8] dark:text-cyan-400 hover:underline cursor-pointer",
							children: "View All"
						})]
					}), recentDocs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-8 text-center space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-slate-600 dark:text-slate-400",
							children: "No documents created or uploaded yet. Generate your first PDF, Word file, presentation, or spreadsheet to see it here."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigate("create", "pdf"),
							className: "inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Create First Document" })]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-slate-100 dark:divide-slate-800",
						children: recentDocs.map((doc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormatIcon, {
									format: doc.format,
									className: "w-4 h-4 shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium text-slate-900 dark:text-white truncate",
										children: doc.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums",
										children: [
											doc.format.toUpperCase(),
											" · ",
											formatFileSize(doc.sizeBytes),
											" ·",
											" ",
											formatDocDate(doc.updatedAt)
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onPreview(doc),
										"aria-label": `Preview ${doc.name}`,
										className: "p-1.5 rounded-lg text-slate-500 hover:text-[#1D4ED8] dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onEditDoc(doc),
										"aria-label": `Edit ${doc.name}`,
										className: "p-1.5 rounded-lg text-slate-500 hover:text-[#1D4ED8] dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => triggerDocumentDownload(doc),
										"aria-label": `Download ${doc.name}`,
										className: "p-1.5 rounded-lg text-slate-500 hover:text-[#1D4ED8] dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" })
									})
								]
							})]
						}, doc.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-[#1D4ED8] dark:text-cyan-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold text-slate-900 dark:text-white",
							children: "Document History"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-4 flex-1 space-y-3 overflow-y-auto max-h-72",
						children: historyEvents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400 py-4 text-center",
							children: "Document creations, edits, conversions, and chat exports will be tracked here."
						}) : historyEvents.map((ev, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onPreview(ev.doc),
							className: "w-full text-left pb-3 border-b border-slate-100 dark:border-slate-800 last:border-b-0 last:pb-0 hover:opacity-80 cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-slate-900 dark:text-white truncate",
									children: ev.docName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-1",
									children: ev.note
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-slate-400 font-mono tabular-nums mt-0.5",
									children: formatDocDate(ev.timestamp)
								})
							]
						}, `${ev.docId}-${idx}`))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutTemplate, { className: "w-4 h-4 text-[#1D4ED8] dark:text-cyan-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold text-slate-900 dark:text-white",
							children: "My Templates"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onNavigate("templates"),
						className: "text-xs font-medium text-[#1D4ED8] dark:text-cyan-400 hover:underline cursor-pointer",
						children: [
							"Browse all ",
							DOCUMENT_TEMPLATES.length,
							" templates"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5",
					children: DOCUMENT_TEMPLATES.slice(0, 8).map((tpl) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onPickTemplate(tpl.id),
						className: "text-left p-4 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-[#1D4ED8] dark:hover:border-cyan-400/60 transition-colors space-y-1.5 cursor-pointer",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tpl.category }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono font-semibold text-[#1D4ED8] dark:text-cyan-400",
									children: tpl.defaultFormat.toUpperCase()
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-semibold text-slate-900 dark:text-white",
								children: tpl.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400 line-clamp-2",
								children: tpl.description
							})
						]
					}, tpl.id))
				})]
			})
		]
	});
}
// src/components/documents/DocumentEditorAndConvertViews.tsx
var AI_EDIT_PRESETS = [
	"Rewrite for clarity, fix all grammar and spelling, and elevate professional tone",
	"Make this resume ATS-friendly with quantified impact bullets and clean section headings",
	"Expand each section with deeper analysis, add a summary table, and improve structure",
	"Convert into a crisp executive report with key takeaways and action items",
	"Simplify technical language so a non-technical stakeholder can follow easily"
];
function DocumentEditorView({ documents, initialDoc, onClearInitialDoc, onDocumentSaved, onPreview }) {
	const [mode, setMode] = (0, import_react.useState)("ai");
	const [aiDocId, setAiDocId] = (0, import_react.useState)(initialDoc?.id || "");
	const [aiUploadFile, setAiUploadFile] = (0, import_react.useState)(null);
	const [aiInstruction, setAiInstruction] = (0, import_react.useState)("");
	const [aiOutputFormat, setAiOutputFormat] = (0, import_react.useState)("same");
	const [aiRunning, setAiRunning] = (0, import_react.useState)(false);
	const [aiError, setAiError] = (0, import_react.useState)(null);
	const [aiResult, setAiResult] = (0, import_react.useState)(null);
	const editorRef = (0, import_react.useRef)(null);
	const [manualTitle, setManualTitle] = (0, import_react.useState)("Untitled Metis Document");
	const [manualFormat, setManualFormat] = (0, import_react.useState)("docx");
	const [fontFamily, setFontFamily] = (0, import_react.useState)("Inter, system-ui, sans-serif");
	const [fontSize, setFontSize] = (0, import_react.useState)(11);
	const [lineSpacing, setLineSpacing] = (0, import_react.useState)(1.45);
	const [marginPt, setMarginPt] = (0, import_react.useState)(54);
	const [headerText, setHeaderText] = (0, import_react.useState)("");
	const [footerText, setFooterText] = (0, import_react.useState)("");
	const [includePageNumbers, setIncludePageNumbers] = (0, import_react.useState)(true);
	const [watermark, setWatermark] = (0, import_react.useState)("");
	const [showLivePreview, setShowLivePreview] = (0, import_react.useState)(false);
	const [manualHtmlSnapshot, setManualHtmlSnapshot] = (0, import_react.useState)("<h1>Document Title</h1><p>Start typing here, paste rich text, or load any document from My Documents above to edit manually with full formatting and layout controls.</p>");
	const [manualLoadingDoc, setManualLoadingDoc] = (0, import_react.useState)(false);
	const [manualSaving, setManualSaving] = (0, import_react.useState)(false);
	const [manualError, setManualError] = (0, import_react.useState)(null);
	const [manualSavedDoc, setManualSavedDoc] = (0, import_react.useState)(null);
	const [pdfOp, setPdfOp] = (0, import_react.useState)("watermark");
	const [pdfDocId, setPdfDocId] = (0, import_react.useState)("");
	const [pdfFiles, setPdfFiles] = (0, import_react.useState)([]);
	const [pageRange, setPageRange] = (0, import_react.useState)("1-3");
	const [pageOrder, setPageOrder] = (0, import_react.useState)("2,1,3");
	const [deletePages, setDeletePages] = (0, import_react.useState)("2");
	const [rotateDegrees, setRotateDegrees] = (0, import_react.useState)(90);
	const [watermarkText, setWatermarkText] = (0, import_react.useState)("CONFIDENTIAL");
	const [pdfHeaderText, setPdfHeaderText] = (0, import_react.useState)("Metis Document Studio");
	const [pdfFooterText, setPdfFooterText] = (0, import_react.useState)("Prepared with Metis AI");
	const [pdfAddPageNumbers, setPdfAddPageNumbers] = (0, import_react.useState)(true);
	const [targetPage, setTargetPage] = (0, import_react.useState)(1);
	const [pdfOutputName, setPdfOutputName] = (0, import_react.useState)("");
	const [pdfRunning, setPdfRunning] = (0, import_react.useState)(false);
	const [pdfError, setPdfError] = (0, import_react.useState)(null);
	const [pdfResult, setPdfResult] = (0, import_react.useState)(null);
	const pdfDocuments = documents.filter((d) => d.format === "pdf");
	(0, import_react.useEffect)(() => {
		if (initialDoc) {
			setAiDocId(initialDoc.id);
			if (initialDoc.format === "pdf") setPdfDocId(initialDoc.id);
			setManualTitle(initialDoc.name.replace(/\.[^.]+$/, ""));
			if ([
				"pdf",
				"docx",
				"html",
				"md",
				"txt",
				"rtf",
				"odt"
			].includes(initialDoc.format)) setManualFormat(initialDoc.format);
			loadDocIntoManualEditor(initialDoc.id);
			onClearInitialDoc?.();
		}
	}, [initialDoc]);
	(0, import_react.useEffect)(() => {
		if (mode === "manual" && editorRef.current && !showLivePreview) {
			const clean = purify_default.sanitize(manualHtmlSnapshot);
			if (editorRef.current.innerHTML !== clean) editorRef.current.innerHTML = clean;
		}
	}, [
		mode,
		showLivePreview,
		manualHtmlSnapshot
	]);
	const loadDocIntoManualEditor = async (docId) => {
		if (!docId) return;
		setManualLoadingDoc(true);
		setManualError(null);
		try {
			const payload = await fetchDocumentPreview(docId);
			setManualTitle(payload.document.name.replace(/\.[^.]+$/, ""));
			let nextHtml = "";
			if (payload.html) nextHtml = purify_default.sanitize(payload.html);
			else if (payload.text) {
				const safeBlocks = payload.text.split(/\n{2,}/).filter((b) => b.trim()).map((block) => {
					return `<p>${block.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br/>")}</p>`;
				}).join("");
				nextHtml = purify_default.sanitize(safeBlocks || "<p></p>");
			} else nextHtml = "<p>Loaded document has binary pages; switch to AI Edit or PDF Toolkit to modify directly, or write replacement content here.</p>";
			setManualHtmlSnapshot(nextHtml);
			if (editorRef.current) editorRef.current.innerHTML = nextHtml;
		} catch (err) {
			setManualError(err instanceof Error ? err.message : "Could not load document into editor.");
		} finally {
			setManualLoadingDoc(false);
		}
	};
	const execFormat = (command, value) => {
		editorRef.current?.focus();
		try {
			document.execCommand(command, false, value);
			if (editorRef.current) setManualHtmlSnapshot(editorRef.current.innerHTML);
		} catch {}
	};
	const handleInsertTable = () => {
		execFormat("insertHTML", "<table style=\"width:100%;border-collapse:collapse;margin:12px 0;\"><thead><tr><th style=\"border:1px solid #cbd5e1;padding:6px;background:#eff6ff;text-align:left;\">Column 1</th><th style=\"border:1px solid #cbd5e1;padding:6px;background:#eff6ff;text-align:left;\">Column 2</th><th style=\"border:1px solid #cbd5e1;padding:6px;background:#eff6ff;text-align:left;\">Column 3</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:6px;\">Item A</td><td style=\"border:1px solid #cbd5e1;padding:6px;\">Details</td><td style=\"border:1px solid #cbd5e1;padding:6px;\">Status</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px;\">Item B</td><td style=\"border:1px solid #cbd5e1;padding:6px;\">Details</td><td style=\"border:1px solid #cbd5e1;padding:6px;\">Status</td></tr></tbody></table><p></p>");
	};
	const handleInsertImageFile = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = () => {
			if (typeof reader.result === "string") execFormat("insertHTML", `<p><img src="${reader.result}" alt="${file.name.replace(/"/g, "")}" style="max-width:100%;height:auto;border-radius:8px;margin:8px 0;" /></p>`);
		};
		reader.readAsDataURL(file);
		e.target.value = "";
	};
	const handleRunAiEdit = async () => {
		if (!aiUploadFile && !aiDocId) {
			setAiError("Select a document from My Documents or upload a file to edit.");
			return;
		}
		if (!aiInstruction.trim()) {
			setAiError("Describe how you want Metis to edit the document.");
			return;
		}
		setAiRunning(true);
		setAiError(null);
		setAiResult(null);
		try {
			const res = await editDocumentWithAi({
				file: aiUploadFile,
				docId: aiUploadFile ? void 0 : aiDocId,
				instruction: aiInstruction.trim(),
				outputFormat: aiOutputFormat
			});
			setAiResult({
				document: res.document,
				changeSummary: res.changeSummary
			});
			if (res.editedHtml) {
				setManualHtmlSnapshot(purify_default.sanitize(res.editedHtml));
				setManualTitle(res.document.name.replace(/\.[^.]+$/, ""));
			}
			onDocumentSaved(res.document);
		} catch (err) {
			setAiError(err instanceof Error ? err.message : "AI editing failed.");
		} finally {
			setAiRunning(false);
		}
	};
	const handleSaveManual = async () => {
		const htmlContent = editorRef.current?.innerHTML || manualHtmlSnapshot;
		if (!htmlContent.trim()) {
			setManualError("Document body is empty.");
			return;
		}
		setManualSaving(true);
		setManualError(null);
		setManualSavedDoc(null);
		try {
			const res = await saveManualDocument({
				title: manualTitle.trim() || "Edited Document",
				html: purify_default.sanitize(htmlContent),
				format: manualFormat,
				fontSize,
				lineSpacing,
				marginPt,
				headerText: headerText.trim() || void 0,
				footerText: footerText.trim() || void 0,
				includePageNumbers,
				watermark: watermark.trim() || void 0
			});
			setManualSavedDoc(res.document);
			onDocumentSaved(res.document);
		} catch (err) {
			setManualError(err instanceof Error ? err.message : "Save failed.");
		} finally {
			setManualSaving(false);
		}
	};
	const handleRunPdfOp = async () => {
		setPdfRunning(true);
		setPdfError(null);
		setPdfResult(null);
		try {
			const res = await runPdfOperation({
				operation: pdfOp,
				files: pdfFiles,
				docId: pdfDocId || void 0,
				pageRange,
				pageOrder,
				deletePages,
				rotateDegrees,
				watermarkText,
				headerText: pdfHeaderText,
				footerText: pdfFooterText,
				addPageNumbers: pdfAddPageNumbers,
				targetPage,
				outputName: pdfOutputName.trim() || void 0
			});
			setPdfResult(res);
			onDocumentSaved(res.document);
		} catch (err) {
			setPdfError(err instanceof Error ? err.message : "PDF operation failed.");
		} finally {
			setPdfRunning(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-6xl mx-auto space-y-6 pb-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight",
					children: "Edit & PDF Studio"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-slate-600 dark:text-slate-400 mt-1",
					children: "Use natural-language AI editing, fine-tune content in the rich-text layout editor, or run precision PDF page operations."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "inline-flex rounded-xl border border-blue-200 dark:border-blue-500/25 bg-white dark:bg-[#0F172A] p-1 gap-1 self-start",
					children: [
						{
							id: "ai",
							label: "AI Automatic Edit",
							icon: WandSparkles
						},
						{
							id: "manual",
							label: "Manual Rich-Text",
							icon: PenLine
						},
						{
							id: "pdf",
							label: "PDF Toolkit",
							icon: Scissors
						}
					].map((tab) => {
						const Icon = tab.icon;
						const active = mode === tab.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setMode(tab.id),
							className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${active ? "bg-[#1D4ED8] text-white shadow-xs" : "text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-white/5"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5" }), tab.label]
						}, tab.id);
					})
				})]
			}),
			mode === "ai" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0F172A] p-5 sm:p-6 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
									children: "Choose from My Documents"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: aiDocId,
									onChange: (e) => {
										setAiDocId(e.target.value);
										if (e.target.value) setAiUploadFile(null);
									},
									className: "w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#1D4ED8]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "-- Select a saved document --"
									}), documents.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: d.id,
										children: [
											d.name,
											" (",
											d.format.toUpperCase(),
											")"
										]
									}, d.id))]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
									children: "Or Upload Document to Edit"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-center gap-2 w-full rounded-xl border border-dashed border-blue-300 dark:border-blue-500/35 bg-blue-50/40 dark:bg-blue-950/20 px-3 py-2.5 text-xs font-medium text-[#1D4ED8] dark:text-cyan-300 hover:bg-blue-50 dark:hover:bg-blue-950/35 cursor-pointer transition-colors",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: aiUploadFile ? aiUploadFile.name : "Upload PDF, DOCX, XLSX, TXT, MD..."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											accept: ".pdf,.docx,.xlsx,.pptx,.txt,.md,.html,.rtf,.csv,.json,.xml,.odt,.ods,.odp",
											onChange: (e) => {
												const f = e.target.files?.[0] || null;
												setAiUploadFile(f);
												if (f) setAiDocId("");
											},
											className: "hidden"
										})
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
									children: "Editing Instructions"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 4,
									value: aiInstruction,
									onChange: (e) => setAiInstruction(e.target.value),
									placeholder: "e.g. \"Make this resume more professional and ATS-friendly, fix grammar, strengthen bullet points with metrics, and format cleanly.\"",
									className: "w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3.5 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8]"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5 pt-1",
									children: AI_EDIT_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setAiInstruction(preset),
										className: "text-left text-[11px] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-slate-600 dark:text-slate-300 hover:border-[#1D4ED8]/40 hover:text-[#1D4ED8] dark:hover:text-cyan-300 transition-colors cursor-pointer",
										children: [preset.slice(0, 52), "..."]
									}, preset))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-white/8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-slate-600 dark:text-slate-400",
									children: "Output Format:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: aiOutputFormat,
									onChange: (e) => setAiOutputFormat(e.target.value),
									className: "rounded-lg border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "same",
										children: "Keep Original Format"
									}), ALL_FORMATS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: f.id,
										children: [
											f.label,
											" — ",
											f.desc
										]
									}, f.id))]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleRunAiEdit,
								disabled: aiRunning,
								className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer",
								children: [aiRunning ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: aiRunning ? "Applying AI Edits..." : "Apply AI Edit" })]
							})]
						}),
						aiError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-500/25 rounded-xl px-3.5 py-2.5",
							children: aiError
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:col-span-5 rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0F172A] p-5 sm:p-6 flex flex-col justify-between",
					children: aiResult ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2.5 rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400",
											children: "Edited Document Ready"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-base font-semibold text-slate-900 dark:text-white truncate mt-0.5",
											children: aiResult.document.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-slate-500 dark:text-slate-400 tabular-nums mt-0.5",
											children: [
												aiResult.document.format.toUpperCase(),
												" ·",
												" ",
												formatFileSize(aiResult.document.sizeBytes)
											]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-blue-50/70 dark:bg-blue-950/25 border border-blue-100 dark:border-blue-500/20 p-3.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-[#1D4ED8] dark:text-cyan-300 mb-1",
									children: "Summary of Changes"
								}), aiResult.changeSummary]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onPreview(aiResult.document),
										className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-blue-200 dark:border-blue-500/30 text-xs font-semibold text-[#1D4ED8] dark:text-cyan-300 hover:bg-blue-50 dark:hover:bg-blue-950/40 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), "Preview"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => triggerDocumentDownload(aiResult.document),
										className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1D4ED8] hover:bg-blue-700 text-xs font-semibold text-white cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Download"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setMode("manual"),
										className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/12 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" }), "Fine-Tune Manually"]
									})
								]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "h-full flex flex-col items-center justify-center text-center py-8 space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-[#1D4ED8] dark:text-cyan-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "w-6 h-6" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-semibold text-slate-900 dark:text-white",
								children: "Natural-Language Document Editing"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed",
								children: "Metis reads your existing PDF, Word, Excel, Markdown, or text file, applies structural and writing improvements, and outputs a clean downloadable file."
							})
						]
					})
				})]
			}),
			mode === "manual" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0F172A] overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70 dark:bg-[#0B1220]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: manualTitle,
								onChange: (e) => setManualTitle(e.target.value),
								placeholder: "Document title",
								className: "rounded-lg border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0F172A] px-3 py-1.5 text-sm font-semibold text-slate-900 dark:text-white min-w-[200px] flex-1 max-w-xs focus:outline-none focus:border-[#1D4ED8]"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								defaultValue: "",
								onChange: (e) => {
									if (e.target.value) loadDocIntoManualEditor(e.target.value);
								},
								className: "rounded-lg border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0F172A] px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: manualLoadingDoc ? "Loading document..." : "Load from My Documents..."
								}), documents.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: d.id,
									children: d.name
								}, d.id))]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										if (editorRef.current) setManualHtmlSnapshot(editorRef.current.innerHTML);
										setShowLivePreview((v) => !v);
									},
									className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${showLivePreview ? "border-[#1D4ED8] bg-blue-50 dark:bg-blue-950/40 text-[#1D4ED8] dark:text-cyan-300" : "border-slate-200 dark:border-white/12 text-slate-700 dark:text-slate-200"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), showLivePreview ? "Back to Editor" : "Live Preview"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: manualFormat,
									onChange: (e) => setManualFormat(e.target.value),
									className: "rounded-lg border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0F172A] px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "docx",
											children: "Export DOCX"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "pdf",
											children: "Export PDF"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "html",
											children: "Export HTML"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "md",
											children: "Export MD"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "txt",
											children: "Export TXT"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "rtf",
											children: "Export RTF"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "odt",
											children: "Export ODT"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleSaveManual,
									disabled: manualSaving,
									className: "inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer",
									children: [manualSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save & Export" })]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-2.5 border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center gap-1.5 bg-white dark:bg-[#0F172A]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: fontFamily,
								onChange: (e) => setFontFamily(e.target.value),
								"aria-label": "Font family",
								className: "rounded-lg border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-2 py-1 text-xs text-slate-800 dark:text-white",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Inter, system-ui, sans-serif",
										children: "Sans-Serif (Inter)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Georgia, Cambria, serif",
										children: "Serif (Georgia)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "'JetBrains Mono', monospace",
										children: "Monospace"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: fontSize,
								onChange: (e) => setFontSize(Number(e.target.value)),
								"aria-label": "Font size",
								className: "rounded-lg border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-2 py-1 text-xs text-slate-800 dark:text-white tabular-nums",
								children: [
									10,
									11,
									12,
									14,
									16,
									18
								].map((sz) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: sz,
									children: [sz, " pt"]
								}, sz))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5 w-px bg-slate-200 dark:bg-white/10 mx-1" }),
							[
								{
									icon: Bold,
									label: "Bold",
									cmd: "bold"
								},
								{
									icon: Italic,
									label: "Italic",
									cmd: "italic"
								},
								{
									icon: Underline,
									label: "Underline",
									cmd: "underline"
								},
								{
									icon: TextAlignStart,
									label: "Align Left",
									cmd: "justifyLeft"
								},
								{
									icon: TextAlignCenter,
									label: "Align Center",
									cmd: "justifyCenter"
								},
								{
									icon: TextAlignEnd,
									label: "Align Right",
									cmd: "justifyRight"
								},
								{
									icon: List,
									label: "Bulleted List",
									cmd: "insertUnorderedList"
								},
								{
									icon: ListOrdered,
									label: "Numbered List",
									cmd: "insertOrderedList"
								}
							].map((btn) => {
								const Icon = btn.icon;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									title: btn.label,
									onClick: () => execFormat(btn.cmd),
									className: "p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-white/10 hover:text-[#1D4ED8] dark:hover:text-cyan-300 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-4 h-4" })
								}, btn.cmd);
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5 w-px bg-slate-200 dark:bg-white/10 mx-1" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								title: "Heading 1",
								onClick: () => execFormat("formatBlock", "H1"),
								className: "p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-white/10 hover:text-[#1D4ED8] cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading1, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								title: "Heading 2",
								onClick: () => execFormat("formatBlock", "H2"),
								className: "p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-white/10 hover:text-[#1D4ED8] cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading2, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								title: "Insert Table",
								onClick: handleInsertTable,
								className: "inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-white/10 hover:text-[#1D4ED8] cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table2, { className: "w-3.5 h-3.5" }), "Table"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								title: "Insert Image",
								className: "inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-white/10 hover:text-[#1D4ED8] cursor-pointer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-3.5 h-3.5" }),
									"Image",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/png,image/jpeg,image/webp",
										onChange: handleInsertImageFile,
										className: "hidden"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-2.5 border-b border-slate-200 dark:border-white/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 bg-slate-50/50 dark:bg-[#0B1220]/70 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500",
									children: "Margins"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: marginPt,
									onChange: (e) => setMarginPt(Number(e.target.value)),
									className: "w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0F172A] px-2 py-1 text-slate-800 dark:text-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 36,
											children: "Narrow (0.5 in)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 54,
											children: "Standard (0.75 in)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 72,
											children: "Wide (1.0 in)"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500",
									children: "Line Spacing"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: lineSpacing,
									onChange: (e) => setLineSpacing(Number(e.target.value)),
									className: "w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0F172A] px-2 py-1 text-slate-800 dark:text-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 1.15,
											children: "1.15"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 1.45,
											children: "1.45"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 1.75,
											children: "1.75"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 2,
											children: "2.0"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500",
									children: "Header Text"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: headerText,
									onChange: (e) => setHeaderText(e.target.value),
									placeholder: "Optional header",
									className: "w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0F172A] px-2 py-1 text-slate-800 dark:text-white"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500",
									children: "Footer Text"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: footerText,
									onChange: (e) => setFooterText(e.target.value),
									placeholder: "Optional footer",
									className: "w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0F172A] px-2 py-1 text-slate-800 dark:text-white"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500",
									children: "Watermark"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: watermark,
									onChange: (e) => setWatermark(e.target.value),
									placeholder: "e.g. DRAFT",
									className: "w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0F172A] px-2 py-1 text-slate-800 dark:text-white"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 pt-4 cursor-pointer text-slate-700 dark:text-slate-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: includePageNumbers,
									onChange: (e) => setIncludePageNumbers(e.target.checked),
									className: "rounded border-slate-300 accent-[#1D4ED8]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Page Numbers" })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-5 sm:p-8 bg-slate-100/80 dark:bg-[#070B14] min-h-[420px]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-3xl mx-auto bg-white text-slate-900 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden",
							style: {
								padding: `${Math.round(marginPt * .65)}px`,
								fontFamily,
								fontSize: `${fontSize + 3}px`,
								lineHeight: lineSpacing
							},
							children: [
								headerText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] text-slate-400 border-b border-slate-200 pb-2 mb-4 flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: headerText }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: manualTitle })]
								}),
								showLivePreview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "prose prose-slate max-w-none min-h-[320px]",
									dangerouslySetInnerHTML: { __html: purify_default.sanitize(manualHtmlSnapshot) }
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									ref: editorRef,
									contentEditable: true,
									suppressContentEditableWarning: true,
									onInput: (e) => setManualHtmlSnapshot(e.target.innerHTML),
									className: "prose prose-slate max-w-none min-h-[320px] focus:outline-none"
								}),
								(footerText || includePageNumbers) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] text-slate-400 border-t border-slate-200 pt-2 mt-6 flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: footerText || "Metis Document Studio" }), includePageNumbers && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Page 1" })]
								})
							]
						})
					}),
					(manualError || manualSavedDoc) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-5 py-3.5 border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#0F172A] flex flex-wrap items-center justify-between gap-3",
						children: manualError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-red-600 dark:text-red-400",
							children: manualError
						}) : manualSavedDoc ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300 font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Saved ",
								manualSavedDoc.name,
								" (",
								formatFileSize(manualSavedDoc.sizeBytes),
								")"
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onPreview(manualSavedDoc),
								className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-200 dark:border-blue-500/30 text-xs font-semibold text-[#1D4ED8] dark:text-cyan-300 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), "Preview"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => triggerDocumentDownload(manualSavedDoc),
								className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Download"]
							})]
						})] }) : null
					})
				]
			}),
			mode === "pdf" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-4 rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0F172A] p-4 space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-slate-500 dark:text-slate-400 px-2 pb-1",
						children: "PDF Operations"
					}), [
						{
							id: "merge",
							label: "Merge Multiple PDFs"
						},
						{
							id: "split",
							label: "Split / Extract Pages"
						},
						{
							id: "reorder",
							label: "Reorder Pages"
						},
						{
							id: "delete-pages",
							label: "Delete Pages"
						},
						{
							id: "rotate",
							label: "Rotate Pages"
						},
						{
							id: "watermark",
							label: "Add Watermark"
						},
						{
							id: "header-footer",
							label: "Header, Footer & Page Numbers"
						},
						{
							id: "insert-image",
							label: "Insert Image into PDF"
						},
						{
							id: "compress",
							label: "Compress / Optimize PDF"
						},
						{
							id: "images-to-pdf",
							label: "Convert Images to PDF"
						}
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setPdfOp(item.id);
							setPdfError(null);
							setPdfResult(null);
						},
						className: `w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${pdfOp === item.id ? "bg-[#1D4ED8] text-white" : "text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-white/5"}`,
						children: item.label
					}, item.id))]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-8 rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0F172A] p-5 sm:p-6 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
							children: [pdfOp !== "images-to-pdf" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
									children: "Saved PDF (Optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: pdfDocId,
									onChange: (e) => setPdfDocId(e.target.value),
									className: "w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2 text-sm text-slate-900 dark:text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "-- Select saved PDF --"
									}), pdfDocuments.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: d.id,
										children: d.name
									}, d.id))]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
									children: pdfOp === "merge" ? "Upload 2+ PDFs to Merge" : pdfOp === "images-to-pdf" ? "Upload PNG / JPG Images" : pdfOp === "insert-image" ? "Upload PDF + Image (or Saved PDF + Image)" : "Or Upload PDF File"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-center gap-2 rounded-xl border border-dashed border-blue-300 dark:border-blue-500/35 bg-blue-50/40 dark:bg-blue-950/20 px-3 py-2 text-xs font-medium text-[#1D4ED8] dark:text-cyan-300 cursor-pointer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: pdfFiles.length > 0 ? `${pdfFiles.length} file(s) selected` : "Choose file(s)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											multiple: pdfOp === "merge" || pdfOp === "images-to-pdf" || pdfOp === "insert-image",
											accept: pdfOp === "images-to-pdf" ? "image/png,image/jpeg" : pdfOp === "insert-image" ? ".pdf,image/png,image/jpeg" : ".pdf",
											onChange: (e) => setPdfFiles(Array.from(e.target.files || [])),
											className: "hidden"
										})
									]
								})]
							})]
						}),
						pdfOp === "split" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
								children: "Pages to Extract (e.g. 1-3, 5)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: pageRange,
								onChange: (e) => setPageRange(e.target.value),
								className: "w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2 text-sm text-slate-900 dark:text-white"
							})]
						}),
						pdfOp === "reorder" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
								children: "New Page Order (comma-separated, e.g. 3,1,2)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: pageOrder,
								onChange: (e) => setPageOrder(e.target.value),
								className: "w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2 text-sm text-slate-900 dark:text-white"
							})]
						}),
						pdfOp === "delete-pages" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
								children: "Pages to Remove (e.g. 2, 4-5)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: deletePages,
								onChange: (e) => setDeletePages(e.target.value),
								className: "w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2 text-sm text-slate-900 dark:text-white"
							})]
						}),
						pdfOp === "rotate" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: "w-4 h-4 text-[#1D4ED8] dark:text-cyan-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: rotateDegrees,
								onChange: (e) => setRotateDegrees(Number(e.target.value)),
								className: "rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2 text-sm text-slate-900 dark:text-white",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 90,
										children: "90° Clockwise"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 180,
										children: "180° Upside Down"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 270,
										children: "270° Counter-Clockwise"
									})
								]
							})]
						}),
						pdfOp === "watermark" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
								children: "Watermark Text"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: watermarkText,
								onChange: (e) => setWatermarkText(e.target.value),
								className: "w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2 text-sm text-slate-900 dark:text-white"
							})]
						}),
						pdfOp === "header-footer" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
										children: "Header Text"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: pdfHeaderText,
										onChange: (e) => setPdfHeaderText(e.target.value),
										className: "w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2 text-sm text-slate-900 dark:text-white"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
										children: "Footer Text"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: pdfFooterText,
										onChange: (e) => setPdfFooterText(e.target.value),
										className: "w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2 text-sm text-slate-900 dark:text-white"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: pdfAddPageNumbers,
										onChange: (e) => setPdfAddPageNumbers(e.target.checked),
										className: "accent-[#1D4ED8]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add automatic Page X of Y numbering" })]
								})
							]
						}),
						pdfOp === "insert-image" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
								children: "Target Page Number"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 1,
								value: targetPage,
								onChange: (e) => setTargetPage(Math.max(1, Number(e.target.value) || 1)),
								className: "w-32 rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2 text-sm text-slate-900 dark:text-white tabular-nums"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-white/8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: pdfOutputName,
								onChange: (e) => setPdfOutputName(e.target.value),
								placeholder: "Optional output file name...",
								className: "rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2 text-xs text-slate-900 dark:text-white min-w-[210px]"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleRunPdfOp,
								disabled: pdfRunning,
								className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-semibold cursor-pointer",
								children: [pdfRunning ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pdfRunning ? "Processing PDF..." : "Run PDF Operation" })]
							})]
						}),
						pdfError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-500/25 rounded-xl px-3.5 py-2.5",
							children: pdfError
						}),
						pdfResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-emerald-200 dark:border-emerald-500/25 bg-emerald-50/70 dark:bg-emerald-950/20 p-4 flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-slate-900 dark:text-white",
								children: pdfResult.document.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-600 dark:text-slate-300 mt-0.5",
								children: [
									pdfResult.summary,
									" · ",
									pdfResult.pageCount,
									" page(s) ·",
									" ",
									formatFileSize(pdfResult.document.sizeBytes)
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onPreview(pdfResult.document),
									className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-200 dark:border-blue-500/30 bg-white dark:bg-[#0F172A] text-xs font-semibold text-[#1D4ED8] dark:text-cyan-300 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), "Preview"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => triggerDocumentDownload(pdfResult.document),
									className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Download PDF"]
								})]
							})]
						})
					]
				})]
			})
		]
	});
}
function DocumentConverterView({ documents, onConverted, onPreview }) {
	const [selectedDocId, setSelectedDocId] = (0, import_react.useState)("");
	const [uploadFiles, setUploadFiles] = (0, import_react.useState)([]);
	const [targetFormat, setTargetFormat] = (0, import_react.useState)("docx");
	const [converting, setConverting] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [convertedResult, setConvertedResult] = (0, import_react.useState)(null);
	const [pdfPageImages, setPdfPageImages] = (0, import_react.useState)([]);
	const handleConvert = async () => {
		if (uploadFiles.length === 0 && !selectedDocId) {
			setError("Upload one or more files or select a document from My Documents.");
			return;
		}
		setConverting(true);
		setError(null);
		setConvertedResult(null);
		setPdfPageImages([]);
		try {
			if (targetFormat === "png-pages") {
				let source;
				if (uploadFiles.length > 0) source = await uploadFiles[0].arrayBuffer();
				else {
					const doc = documents.find((d) => d.id === selectedDocId);
					if (!doc || doc.format !== "pdf") throw new Error("Please select or upload a PDF file to convert to PNG images.");
					source = `/api/documents/files/${encodeURIComponent(doc.id)}/preview?raw=1`;
				}
				const rendered = await renderPdfPagesToImages(source, {
					maxPages: 25,
					scale: 1.8
				});
				setPdfPageImages(rendered.images);
			} else {
				const res = await convertDocumentFiles({
					files: uploadFiles,
					docId: uploadFiles.length > 0 ? void 0 : selectedDocId,
					targetFormat
				});
				setConvertedResult(res);
				onConverted(res.document);
			}
		} catch (err) {
			setError(err instanceof Error ? err.message : "Conversion failed.");
		} finally {
			setConverting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-5xl mx-auto space-y-6 pb-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight",
			children: "Convert Files"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-slate-600 dark:text-slate-400 mt-1",
			children: "Convert seamlessly between PDF, Word (DOCX), PowerPoint (PPTX), Excel (XLSX), CSV, Markdown, HTML, RTF, TXT, JSON, XML, ODT, ODS, ODP, and PNG page images."
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0F172A] p-5 sm:p-6 space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
							children: "Upload Source File(s)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-blue-200 dark:border-blue-500/30 bg-blue-50/35 dark:bg-blue-950/20 px-4 py-6 text-center cursor-pointer hover:border-[#1D4ED8] transition-colors",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-6 h-6 text-[#1D4ED8] dark:text-cyan-300" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-slate-800 dark:text-white",
									children: uploadFiles.length > 0 ? uploadFiles.map((f) => f.name).join(", ") : "Drop or select PDF, DOCX, PPTX, XLSX, TXT, MD, HTML, CSV, PNG/JPG..."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500",
									children: "Select multiple images when converting Images to PDF"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "file",
									multiple: true,
									accept: ".pdf,.docx,.pptx,.xlsx,.txt,.csv,.rtf,.md,.html,.json,.xml,.odt,.ods,.odp,image/png,image/jpeg",
									onChange: (e) => {
										const files = Array.from(e.target.files || []);
										setUploadFiles(files);
										if (files.length > 0) setSelectedDocId("");
									},
									className: "hidden"
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
								children: "Or Pick From My Documents"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: selectedDocId,
								onChange: (e) => {
									setSelectedDocId(e.target.value);
									if (e.target.value) setUploadFiles([]);
								},
								className: "w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2.5 text-sm text-slate-900 dark:text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "-- Select a saved document --"
								}), documents.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: d.id,
									children: [
										d.name,
										" (",
										d.format.toUpperCase(),
										")"
									]
								}, d.id))]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
								children: "Target Format"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: targetFormat,
								onChange: (e) => setTargetFormat(e.target.value),
								className: "w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2.5 text-sm font-semibold text-slate-900 dark:text-white",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("optgroup", {
										label: "Core Office & PDF",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "pdf",
												children: "PDF — Portable Document Format"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "docx",
												children: "DOCX — Editable Microsoft Word"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "pptx",
												children: "PPTX — PowerPoint Presentation"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "xlsx",
												children: "XLSX — Excel Spreadsheet"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "png-pages",
												children: "PNG Images — Render PDF Pages to Images"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("optgroup", {
										label: "Web, Text & Data",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "txt",
												children: "TXT — Plain Text"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "md",
												children: "MD — Markdown"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "html",
												children: "HTML — Styled Web Page"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "rtf",
												children: "RTF — Rich Text Format"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "csv",
												children: "CSV — Comma-Separated Data"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "json",
												children: "JSON — Structured JSON"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "xml",
												children: "XML — Structured XML"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("optgroup", {
										label: "OpenDocument",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "odt",
												children: "ODT — OpenDocument Text"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "ods",
												children: "ODS — OpenDocument Spreadsheet"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "odp",
												children: "ODP — OpenDocument Presentation"
											})
										]
									})
								]
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-white/8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-medium text-slate-500",
						children: "Quick targets:"
					}), [
						{
							label: "To PDF",
							value: "pdf"
						},
						{
							label: "To Word (DOCX)",
							value: "docx"
						},
						{
							label: "To PowerPoint (PPTX)",
							value: "pptx"
						},
						{
							label: "To Excel (XLSX)",
							value: "xlsx"
						},
						{
							label: "To CSV",
							value: "csv"
						},
						{
							label: "To Markdown",
							value: "md"
						},
						{
							label: "PDF to PNG Images",
							value: "png-pages"
						}
					].map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setTargetFormat(q.value),
						className: `px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${targetFormat === q.value ? "border-[#1D4ED8] bg-blue-50 dark:bg-blue-950/40 text-[#1D4ED8] dark:text-cyan-300" : "border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-blue-300"}`,
						children: q.label
					}, q.value))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleConvert,
						disabled: converting,
						className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-semibold cursor-pointer",
						children: [converting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: converting ? "Converting..." : "Convert Now" })]
					})
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-500/25 rounded-xl px-3.5 py-2.5",
					children: error
				}),
				convertedResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-emerald-200 dark:border-emerald-500/25 bg-emerald-50/70 dark:bg-emerald-950/20 p-4 space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormatIcon, {
								format: convertedResult.document.format,
								className: "w-5 h-5"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-slate-900 dark:text-white",
								children: convertedResult.document.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400 tabular-nums",
								children: [
									convertedResult.document.format.toUpperCase(),
									" ·",
									" ",
									formatFileSize(convertedResult.document.sizeBytes)
								]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onPreview(convertedResult.document),
								className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-200 dark:border-blue-500/30 bg-white dark:bg-[#0F172A] text-xs font-semibold text-[#1D4ED8] dark:text-cyan-300 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), "Preview"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => triggerDocumentDownload(convertedResult.document),
								className: "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Download"]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-600 dark:text-slate-300",
						children: convertedResult.formattingNotice
					})]
				}),
				pdfPageImages.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 pt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
						children: [
							"Rendered ",
							pdfPageImages.length,
							" PDF page(s) to PNG images:"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4",
						children: pdfPageImages.map((pg) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1220] p-2.5 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: pg.dataUrl,
								alt: `Page ${pg.pageNumber}`,
								className: "w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-medium text-slate-700 dark:text-slate-300 tabular-nums",
									children: ["Page ", pg.pageNumber]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: pg.dataUrl,
									download: `page-${pg.pageNumber}.png`,
									className: "inline-flex items-center gap-1 text-[#1D4ED8] dark:text-cyan-300 font-semibold hover:underline",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "PNG"]
								})]
							})]
						}, pg.pageNumber))
					})]
				})
			]
		})]
	});
}
function DocumentAnalyzerView({ documents, onCreated, onPreview }) {
	const [selectedDocIds, setSelectedDocIds] = (0, import_react.useState)([]);
	const [uploadFiles, setUploadFiles] = (0, import_react.useState)([]);
	const [mode, setMode] = (0, import_react.useState)("summarize");
	const [focusPrompt, setFocusPrompt] = (0, import_react.useState)("");
	const [targetPages, setTargetPages] = (0, import_react.useState)(5);
	const [outputFormat, setOutputFormat] = (0, import_react.useState)("pdf");
	const [running, setRunning] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [analysisText, setAnalysisText] = (0, import_react.useState)("");
	const [generatedDoc, setGeneratedDoc] = (0, import_react.useState)(null);
	const [analyzedMeta, setAnalyzedMeta] = (0, import_react.useState)([]);
	const [qaHistory, setQaHistory] = (0, import_react.useState)([]);
	const [qaInput, setQaInput] = (0, import_react.useState)("");
	const [qaLoading, setQaLoading] = (0, import_react.useState)(false);
	const toggleDocId = (id) => {
		setSelectedDocIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	};
	const handleAnalyze = async () => {
		if (uploadFiles.length === 0 && selectedDocIds.length === 0) {
			setError("Upload one or more files or select documents from My Documents.");
			return;
		}
		setRunning(true);
		setError(null);
		setGeneratedDoc(null);
		try {
			const res = await analyzeDocuments({
				files: uploadFiles,
				docIds: selectedDocIds,
				mode,
				question: focusPrompt.trim() || void 0,
				outputFormat: mode === "condense-file" ? outputFormat : void 0,
				targetPages: mode === "condense-file" ? targetPages : void 0
			});
			setAnalysisText(res.analysis);
			setAnalyzedMeta(res.documentsAnalyzed || []);
			if (res.generatedDocument) {
				setGeneratedDoc(res.generatedDocument);
				onCreated(res.generatedDocument);
			}
		} catch (err) {
			setError(err instanceof Error ? err.message : "Document analysis failed.");
		} finally {
			setRunning(false);
		}
	};
	const handleAskFollowUp = async () => {
		const q = qaInput.trim();
		if (!q || qaLoading) return;
		if (uploadFiles.length === 0 && selectedDocIds.length === 0) {
			setError("Select or upload at least one document before asking questions.");
			return;
		}
		const nextHistory = [...qaHistory, {
			role: "user",
			content: q
		}];
		setQaHistory(nextHistory);
		setQaInput("");
		setQaLoading(true);
		setError(null);
		try {
			const res = await analyzeDocuments({
				files: uploadFiles,
				docIds: selectedDocIds,
				mode: "qa",
				question: q,
				history: qaHistory
			});
			setQaHistory([...nextHistory, {
				role: "assistant",
				content: res.analysis
			}]);
		} catch (err) {
			setQaHistory([...nextHistory, {
				role: "assistant",
				content: `Unable to answer right now: ${err instanceof Error ? err.message : "Analysis failed."}`
			}]);
		} finally {
			setQaLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-6xl mx-auto space-y-6 pb-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight",
			children: "AI Document Analyzer"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-slate-600 dark:text-slate-400 mt-1",
			children: "Summarize long reports and 100+ page PDFs, extract tables and key facts, compare multiple versions, condense into a shorter downloadable file, and ask follow-up questions."
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 lg:grid-cols-12 gap-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-5 rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0F172A] p-5 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
							children: "Upload 1–4 Documents"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center justify-center gap-2 rounded-xl border border-dashed border-blue-300 dark:border-blue-500/35 bg-blue-50/40 dark:bg-blue-950/20 px-3 py-3 text-xs font-medium text-[#1D4ED8] dark:text-cyan-300 cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4 shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: uploadFiles.length > 0 ? `${uploadFiles.length} uploaded file(s)` : "Upload PDF, DOCX, PPTX, XLSX, TXT, MD..."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "file",
									multiple: true,
									accept: ".pdf,.docx,.pptx,.xlsx,.txt,.md,.html,.csv,.json,.xml,.rtf,.odt,.ods,.odp",
									onChange: (e) => setUploadFiles(Array.from(e.target.files || []).slice(0, 4)),
									className: "hidden"
								})
							]
						})]
					}),
					documents.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
							children: [
								"Or Select from My Documents (",
								selectedDocIds.length,
								" selected)"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "max-h-40 overflow-y-auto space-y-1.5 pr-1",
							children: documents.slice(0, 14).map((doc) => {
								const checked = selectedDocIds.includes(doc.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => toggleDocId(doc.id),
									className: `w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-left text-xs transition-colors cursor-pointer ${checked ? "border-[#1D4ED8] bg-blue-50 dark:bg-blue-950/40 text-[#1D4ED8] dark:text-cyan-300 font-semibold" : "border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/[0.03]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormatIcon, {
											format: doc.format,
											className: "w-3.5 h-3.5 shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: doc.name
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] uppercase opacity-75 shrink-0",
										children: doc.format
									})]
								}, doc.id);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
							children: "Analysis Mode"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [
								{
									id: "summarize",
									label: "Summarize"
								},
								{
									id: "explain-simple",
									label: "Explain Simply"
								},
								{
									id: "extract-key-info",
									label: "Extract Key Info"
								},
								{
									id: "extract-tables",
									label: "Extract Tables"
								},
								{
									id: "compare",
									label: "Compare Docs"
								},
								{
									id: "condense-file",
									label: "Condense to File"
								}
							].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMode(m.id),
								className: `px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${mode === m.id ? "border-[#1D4ED8] bg-[#1D4ED8] text-white" : "border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-blue-300"}`,
								children: m.label
							}, m.id))
						})]
					}),
					mode === "condense-file" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3 p-3 rounded-xl bg-blue-50/60 dark:bg-blue-950/25 border border-blue-100 dark:border-blue-500/20",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-semibold text-slate-700 dark:text-slate-200",
								children: "Target Pages"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 1,
								max: 25,
								value: targetPages,
								onChange: (e) => setTargetPages(Math.max(1, Number(e.target.value) || 5)),
								className: "w-full rounded-lg border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0F172A] px-2.5 py-1.5 text-xs text-slate-900 dark:text-white tabular-nums"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-semibold text-slate-700 dark:text-slate-200",
								children: "Export Format"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: outputFormat,
								onChange: (e) => setOutputFormat(e.target.value),
								className: "w-full rounded-lg border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0F172A] px-2.5 py-1.5 text-xs text-slate-900 dark:text-white",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "pdf",
										children: "PDF"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "docx",
										children: "DOCX"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "md",
										children: "Markdown"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "html",
										children: "HTML"
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
							children: "Optional Focus / Specific Question"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: focusPrompt,
							onChange: (e) => setFocusPrompt(e.target.value),
							placeholder: "e.g. Highlight financial risks, deadlines, and compliance clauses",
							className: "w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2 text-xs text-slate-900 dark:text-white"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleAnalyze,
						disabled: running,
						className: "w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-semibold cursor-pointer",
						children: [running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSearch, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: running ? "Analyzing Documents..." : mode === "condense-file" ? `Condense Into ${targetPages}-Page ${outputFormat.toUpperCase()}` : "Run Document Analysis" })]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-500/25 rounded-xl px-3 py-2",
						children: error
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-7 space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0F172A] p-5 sm:p-6 min-h-[260px] space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-semibold text-slate-900 dark:text-white",
								children: "Analysis Report"
							}), analyzedMeta.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-slate-500 tabular-nums",
								children: analyzedMeta.map((d) => d.pageCount ? `${d.name} (${d.pageCount}p)` : d.name).join(" · ")
							})]
						}),
						generatedDoc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-emerald-200 dark:border-emerald-500/25 bg-emerald-50/70 dark:bg-emerald-950/20 p-3.5 flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-5 h-5 text-emerald-600 dark:text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-slate-900 dark:text-white",
									children: generatedDoc.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-500",
									children: ["Condensed document ready · ", formatFileSize(generatedDoc.sizeBytes)]
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onPreview(generatedDoc),
									className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-blue-200 dark:border-blue-500/30 bg-white dark:bg-[#0F172A] text-xs font-semibold text-[#1D4ED8] dark:text-cyan-300 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), "Preview"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => triggerDocumentDownload(generatedDoc),
									className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Download"]
								})]
							})]
						}),
						analysisText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm text-slate-800 dark:text-slate-200 leading-relaxed",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownRenderer, { content: analysisText })
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400 py-10 text-center",
							children: "Select or upload documents and run any analysis mode to view structured insights, tables, or document comparisons here."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0F172A] p-5 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-4 h-4 text-[#1D4ED8] dark:text-cyan-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-semibold text-slate-900 dark:text-white",
								children: "Follow-Up Q&A (Retains Active Documents)"
							})]
						}),
						qaHistory.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "max-h-72 overflow-y-auto space-y-3 pr-1",
							children: qaHistory.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${item.role === "user" ? "bg-[#1D4ED8] text-white ml-8" : "bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 mr-4"}`,
								children: item.role === "assistant" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownRenderer, { content: item.content }) : item.content
							}, idx))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: qaInput,
								onChange: (e) => setQaInput(e.target.value),
								onKeyDown: (e) => {
									if (e.key === "Enter") {
										e.preventDefault();
										handleAskFollowUp();
									}
								},
								placeholder: "Ask a follow-up question about the selected document(s)...",
								className: "flex-1 rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#1D4ED8]"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleAskFollowUp,
								disabled: qaLoading || !qaInput.trim(),
								className: "inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-blue-700 disabled:opacity-45 text-white text-xs font-semibold cursor-pointer",
								children: [qaLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" }), "Ask"]
							})]
						})
					]
				})]
			})]
		})]
	});
}
// src/components/documents/DocumentVaultAndAssistantViews.tsx
function MyDocumentsView({ documents, folders, onRefresh, onDocumentSaved, onDocumentDeleted, onFolderCreated, onPreview, onEditDoc }) {
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [formatFilter, setFormatFilter] = (0, import_react.useState)("all");
	const [activeFolderId, setActiveFolderId] = (0, import_react.useState)("all");
	const [sortBy, setSortBy] = (0, import_react.useState)("newest");
	const [newFolderName, setNewFolderName] = (0, import_react.useState)("");
	const [creatingFolder, setCreatingFolder] = (0, import_react.useState)(false);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [renamingId, setRenamingId] = (0, import_react.useState)(null);
	const [renameDraft, setRenameDraft] = (0, import_react.useState)("");
	const [historyDoc, setHistoryDoc] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const filteredDocs = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return [...documents.filter((doc) => {
			if (activeFolderId !== "all" && doc.folderId !== activeFolderId) return false;
			if (formatFilter !== "all" && doc.format !== formatFilter) return false;
			if (q && !doc.name.toLowerCase().includes(q) && !doc.summary.toLowerCase().includes(q) && !doc.format.toLowerCase().includes(q)) return false;
			return true;
		})].sort((a, b) => {
			if (sortBy === "newest") return b.updatedAt - a.updatedAt;
			if (sortBy === "oldest") return a.updatedAt - b.updatedAt;
			if (sortBy === "name") return a.name.localeCompare(b.name);
			return b.sizeBytes - a.sizeBytes;
		});
	}, [
		documents,
		activeFolderId,
		formatFilter,
		searchQuery,
		sortBy
	]);
	const handleUpload = async (file) => {
		if (!file) return;
		setUploading(true);
		setError(null);
		try {
			onDocumentSaved((await uploadDocumentFile(file, activeFolderId !== "all" ? activeFolderId : "folder_general")).document);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Upload failed.");
		} finally {
			setUploading(false);
		}
	};
	const handleCreateFolder = async () => {
		const clean = newFolderName.trim();
		if (!clean) return;
		setCreatingFolder(true);
		setError(null);
		try {
			onFolderCreated((await createDocFolder(clean, "#1D4ED8")).folder);
			setNewFolderName("");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to create folder.");
		} finally {
			setCreatingFolder(false);
		}
	};
	const handleDeleteFolder = async (folderId) => {
		setError(null);
		try {
			await deleteDocFolder(folderId);
			if (activeFolderId === folderId) setActiveFolderId("all");
			await onRefresh();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to delete folder.");
		}
	};
	const handleCommitRename = async (docId) => {
		const clean = renameDraft.trim();
		if (!clean) {
			setRenamingId(null);
			return;
		}
		try {
			onDocumentSaved((await updateDocumentMeta(docId, { name: clean })).document);
			setRenamingId(null);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Rename failed.");
		}
	};
	const handleMoveFolder = async (docId, folderId) => {
		try {
			onDocumentSaved((await updateDocumentMeta(docId, { folderId })).document);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Move failed.");
		}
	};
	const handleDeleteDoc = async (doc) => {
		try {
			await deleteDocumentFile(doc.id);
			onDocumentDeleted(doc.id);
			if (historyDoc?.id === doc.id) setHistoryDoc(null);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Delete failed.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-6xl mx-auto space-y-6 pb-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight",
					children: "My Documents"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-slate-600 dark:text-slate-400 mt-1",
					children: "Organize generated and uploaded files in folders, inspect revision history, rename, preview, edit, or download anytime."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer self-start",
					children: [
						uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uploading ? "Uploading..." : "Upload Document" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "file",
							accept: ".pdf,.docx,.pptx,.xlsx,.txt,.csv,.rtf,.md,.html,.json,.xml,.odt,.ods,.odp,image/png,image/jpeg",
							onChange: (e) => {
								handleUpload(e.target.files?.[0]);
								e.target.value = "";
							},
							className: "hidden"
						})
					]
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-500/25 rounded-xl px-4 py-2.5",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-3 rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0F172A] p-4 space-y-4 self-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-slate-500 dark:text-slate-400 px-2 pb-1",
								children: "Folders"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveFolderId("all"),
								className: `w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer ${activeFolderId === "all" ? "bg-[#1D4ED8] text-white" : "text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-white/5"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { className: "w-3.5 h-3.5" }), "All Documents"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums opacity-80",
									children: documents.length
								})]
							}),
							folders.map((folder) => {
								const count = documents.filter((d) => d.folderId === folder.id).length;
								const isSelected = activeFolderId === folder.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `group flex items-center justify-between gap-1 px-3 py-2 rounded-xl text-xs font-medium ${isSelected ? "bg-blue-50 dark:bg-blue-950/40 text-[#1D4ED8] dark:text-cyan-300 font-semibold" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/[0.04]"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setActiveFolderId(folder.id),
											className: "flex-1 flex items-center gap-2 min-w-0 text-left cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: folder.name
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] opacity-70 tabular-nums",
											children: count
										}),
										folder.id !== "folder_general" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleDeleteFolder(folder.id),
											"aria-label": `Delete folder ${folder.name}`,
											className: "opacity-0 group-hover:opacity-100 p-0.5 text-slate-400 hover:text-red-500 cursor-pointer",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
										})
									]
								}, folder.id);
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-3 border-t border-slate-100 dark:border-white/10 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: newFolderName,
							onChange: (e) => setNewFolderName(e.target.value),
							onKeyDown: (e) => {
								if (e.key === "Enter") handleCreateFolder();
							},
							placeholder: "New folder name...",
							className: "w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2 text-xs text-slate-900 dark:text-white"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleCreateFolder,
							disabled: creatingFolder || !newFolderName.trim(),
							className: "w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-blue-200 dark:border-blue-500/30 text-xs font-semibold text-[#1D4ED8] dark:text-cyan-300 hover:bg-blue-50 dark:hover:bg-blue-950/35 disabled:opacity-45 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderPlus, { className: "w-3.5 h-3.5" }), "Create Folder"]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-9 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0F172A] p-4 flex flex-wrap items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex-1 min-w-[200px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: searchQuery,
										onChange: (e) => setSearchQuery(e.target.value),
										placeholder: "Search by file name, summary, or format...",
										className: "w-full rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#1D4ED8]"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: formatFilter,
									onChange: (e) => setFormatFilter(e.target.value),
									className: "rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2 text-xs font-medium text-slate-800 dark:text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "all",
										children: "All Formats"
									}), ALL_FORMATS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: f.id,
										children: f.label
									}, f.id))]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: sortBy,
									onChange: (e) => setSortBy(e.target.value),
									className: "rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B1220] px-3 py-2 text-xs font-medium text-slate-800 dark:text-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "newest",
											children: "Sort: Newest"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "oldest",
											children: "Sort: Oldest"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "name",
											children: "Sort: Name (A–Z)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "size",
											children: "Sort: Largest Size"
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0F172A] overflow-hidden",
							children: filteredDocs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-16 text-center space-y-2 px-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-8 h-8 text-blue-400 mx-auto" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-slate-900 dark:text-white",
										children: "No documents match your filter"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500",
										children: "Create a new document, export a Metis conversation, or upload an existing file above."
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-slate-100 dark:divide-white/8",
								children: filteredDocs.map((doc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-blue-50/35 dark:hover:bg-white/[0.02] transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-3 min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/35 shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormatIcon, {
												format: doc.format,
												className: "w-5 h-5"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [renamingId === doc.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: renameDraft,
													onChange: (e) => setRenameDraft(e.target.value),
													onKeyDown: (e) => {
														if (e.key === "Enter") handleCommitRename(doc.id);
														if (e.key === "Escape") setRenamingId(null);
													},
													autoFocus: true,
													className: "rounded-lg border border-[#1D4ED8] bg-white dark:bg-[#0B1220] px-2.5 py-1 text-xs font-semibold text-slate-900 dark:text-white w-full max-w-xs"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => void handleCommitRename(doc.id),
													className: "p-1.5 rounded-lg bg-[#1D4ED8] text-white cursor-pointer",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" })
												})]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => onPreview(doc),
												className: "text-sm font-semibold text-slate-900 dark:text-white hover:text-[#1D4ED8] dark:hover:text-cyan-300 truncate block max-w-full text-left cursor-pointer",
												children: doc.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400 mt-1 tabular-nums",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold uppercase text-[#1D4ED8] dark:text-cyan-300",
														children: doc.format
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatFileSize(doc.sizeBytes) }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Created ", formatDocDate(doc.createdAt)] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Modified ", formatDocDate(doc.updatedAt)] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
														value: doc.folderId,
														onChange: (e) => void handleMoveFolder(doc.id, e.target.value),
														"aria-label": `Folder for ${doc.name}`,
														className: "bg-transparent border border-slate-200 dark:border-white/10 rounded px-1.5 py-0.5 text-[11px] text-slate-600 dark:text-slate-300",
														children: folders.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: f.id,
															children: f.name
														}, f.id))
													})
												]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 shrink-0 flex-wrap",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => onPreview(doc),
												title: "Preview",
												className: "p-2 rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:hover:text-cyan-300 cursor-pointer",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => onEditDoc(doc),
												title: "Edit",
												className: "p-2 rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:hover:text-cyan-300 cursor-pointer",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setRenamingId(doc.id);
													setRenameDraft(doc.name);
												},
												title: "Rename",
												className: "p-2 rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-3.5 h-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setHistoryDoc((prev) => prev?.id === doc.id ? null : doc),
												title: "Document History",
												className: "p-2 rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "w-3.5 h-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => triggerDocumentDownload(doc),
												title: "Download",
												className: "inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void handleDeleteDoc(doc),
												title: "Delete",
												className: "p-2 rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 hover:text-red-600 hover:border-red-300 cursor-pointer",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
											})
										]
									})]
								}, doc.id))
							})
						}),
						historyDoc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-blue-200 dark:border-blue-500/30 bg-blue-50/60 dark:bg-blue-950/25 p-4 space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-semibold text-[#1D4ED8] dark:text-cyan-300 inline-flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5" }),
										"Document History — ",
										historyDoc.name
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setHistoryDoc(null),
									className: "text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-1.5",
								children: (historyDoc.history || []).map((entry, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-xs text-slate-700 dark:text-slate-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: entry.note }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-slate-500 tabular-nums shrink-0",
										children: new Date(entry.timestamp).toLocaleString()
									})]
								}, idx))
							})]
						})
					]
				})]
			})
		]
	});
}
var ASSISTANT_PROMPTS = [
	"Create a professional 8-slide PowerPoint presentation about Artificial Intelligence in 2026",
	"Create an Excel spreadsheet for tracking monthly personal expenses with live SUM and AVERAGE formulas",
	"Convert my latest Metis conversation into a formatted PDF document",
	"Create an executive project report PDF on Cloud Migration Strategy with a risk table"
];
function AiDocumentAssistantView({ documents, sessions, onDocumentCreated, onPreview, onEditDoc }) {
	const [messages, setMessages] = (0, import_react.useState)([{
		id: "welcome",
		role: "assistant",
		content: "Welcome to the **Metis AI Document Assistant**. Tell me what file you want to create, edit, summarize, or export—from PDFs, Word reports, and PowerPoint decks to Excel spreadsheets with formulas or exporting your latest Metis conversation."
	}]);
	const [input, setInput] = (0, import_react.useState)("");
	const [attachedIds, setAttachedIds] = (0, import_react.useState)([]);
	const [showAttachPicker, setShowAttachPicker] = (0, import_react.useState)(false);
	const [sending, setSending] = (0, import_react.useState)(false);
	const toggleAttach = (id) => {
		setAttachedIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	};
	const handleSend = async (overrideText) => {
		const prompt = (overrideText ?? input).trim();
		if (!prompt || sending) return;
		setInput("");
		const userMsg = {
			id: crypto.randomUUID(),
			role: "user",
			content: prompt
		};
		const nextMessages = [...messages, userMsg];
		setMessages(nextMessages);
		setSending(true);
		try {
			const latestSession = sessions.find((s) => s.messages.length > 0) || sessions[0];
			const fullLatestMsgs = latestSession ? loadFullSessionMessages(latestSession) : [];
			const res = await sendDocumentAssistantMessage({
				message: prompt,
				history: messages.filter((m) => m.id !== "welcome").slice(-10).map((m) => ({
					role: m.role,
					content: m.content
				})),
				attachedDocIds: attachedIds,
				recentConversation: latestSession && fullLatestMsgs.length > 0 ? {
					title: latestSession.title,
					messages: fullLatestMsgs.map((m) => ({
						role: m.role,
						text: m.text,
						createdAt: m.createdAt
					}))
				} : void 0
			});
			if (res.generatedDocument) onDocumentCreated(res.generatedDocument);
			setMessages([...nextMessages, {
				id: crypto.randomUUID(),
				role: "assistant",
				content: res.reply,
				generatedDocument: res.generatedDocument
			}]);
		} catch (err) {
			setMessages([...nextMessages, {
				id: crypto.randomUUID(),
				role: "assistant",
				content: `I couldn't complete that document request: ${err instanceof Error ? err.message : "Request failed."}`
			}]);
		} finally {
			setSending(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-4xl mx-auto h-full flex flex-col gap-4 pb-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight",
				children: "AI Document Assistant"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-slate-600 dark:text-slate-400 mt-1",
				children: "Describe any document workflow in plain language—Metis builds, edits, analyzes, and delivers downloadable files right inside the thread."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: ASSISTANT_PROMPTS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => void handleSend(p),
					disabled: sending,
					className: "text-left text-xs px-3 py-1.5 rounded-xl border border-blue-200/80 dark:border-blue-500/25 bg-white dark:bg-[#0F172A] text-slate-700 dark:text-slate-200 hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:hover:text-cyan-300 transition-colors cursor-pointer",
					children: p
				}, p))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 min-h-[340px] overflow-y-auto rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0F172A] p-4 sm:p-5 space-y-4",
				children: [messages.map((msg) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `flex flex-col gap-2 ${msg.role === "user" ? "items-end" : "items-start"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${msg.role === "user" ? "bg-[#1D4ED8] text-white" : "bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200"}`,
						children: msg.role === "assistant" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownRenderer, { content: msg.content }) : msg.content
					}), msg.generatedDocument && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-[88%] rounded-xl border border-blue-200 dark:border-blue-500/30 bg-blue-50/70 dark:bg-blue-950/30 px-4 py-3 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormatIcon, {
								format: msg.generatedDocument.format,
								className: "w-5 h-5 shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-slate-900 dark:text-white truncate",
									children: msg.generatedDocument.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-500 dark:text-slate-400 tabular-nums",
									children: [
										msg.generatedDocument.format.toUpperCase(),
										" ·",
										" ",
										formatFileSize(msg.generatedDocument.sizeBytes)
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onPreview(msg.generatedDocument),
									className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-blue-200 dark:border-blue-500/30 bg-white dark:bg-[#0F172A] text-xs font-semibold text-[#1D4ED8] dark:text-cyan-300 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), "Preview"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onEditDoc(msg.generatedDocument),
									className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0F172A] text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" }), "Edit"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => triggerDocumentDownload(msg.generatedDocument),
									className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Download"]
								})
							]
						})]
					})]
				}, msg.id)), sending && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-2 text-xs text-[#1D4ED8] dark:text-cyan-300 px-3 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/30",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Working on your document request..." })]
				})]
			}),
			showAttachPicker && documents.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-blue-200 dark:border-blue-500/25 bg-white dark:bg-[#0F172A] p-3 flex flex-wrap gap-1.5",
				children: documents.slice(0, 10).map((doc) => {
					const active = attachedIds.includes(doc.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => toggleAttach(doc.id),
						className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${active ? "border-[#1D4ED8] bg-[#1D4ED8] text-white font-semibold" : "border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate max-w-[160px]",
							children: doc.name
						})
					}, doc.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-blue-200 dark:border-white/12 bg-white dark:bg-[#0F172A] p-2.5 flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowAttachPicker((v) => !v),
						className: `inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium cursor-pointer ${attachedIds.length > 0 ? "bg-blue-50 dark:bg-blue-950/40 text-[#1D4ED8] dark:text-cyan-300 font-semibold" : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: attachedIds.length > 0 ? `${attachedIds.length} Attached` : "Attach" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: input,
						onChange: (e) => setInput(e.target.value),
						onKeyDown: (e) => {
							if (e.key === "Enter") {
								e.preventDefault();
								handleSend();
							}
						},
						placeholder: "Ask Metis: \"Create a 10-slide deck on AI\" or \"Summarize my attached PDF\"...",
						className: "flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none px-1"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void handleSend(),
						disabled: sending || !input.trim(),
						className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-blue-700 disabled:opacity-45 text-white text-xs font-semibold cursor-pointer",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3 h-3" })
						]
					})
				]
			})
		]
	});
}
function ChatToDocumentView({ sessions, onExported }) {
	const [activeExportSession, setActiveExportSession] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-5xl mx-auto space-y-6 pb-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tracking-tight",
				children: "Chat to Document"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-slate-600 dark:text-slate-400 mt-1",
				children: "Convert any complete Metis conversation into a formatted PDF, Word (DOCX), Markdown, HTML, or plain text document—with full history preservation and selective message filtering."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: sessions.map((session) => {
					const allMsgs = loadFullSessionMessages(session);
					const lastSnippet = allMsgs[allMsgs.length - 1]?.text || "No messages yet.";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-blue-100 dark:border-white/10 bg-white dark:bg-[#0F172A] p-5 flex flex-col justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "p-2 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-[#1D4ED8] dark:text-cyan-300 shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareText, { className: "w-4 h-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-semibold text-slate-900 dark:text-white truncate",
											children: session.title
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-semibold text-[#1D4ED8] dark:text-cyan-300 tabular-nums shrink-0",
										children: [
											allMsgs.length,
											" msg",
											allMsgs.length === 1 ? "" : "s"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed",
									children: lastSnippet
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-400 tabular-nums",
									children: ["Updated ", formatDocDate(session.updatedAt)]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: allMsgs.length === 0,
							onClick: () => setActiveExportSession(session),
							className: "w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-blue-700 disabled:opacity-40 text-white text-xs font-semibold cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export Conversation (PDF / DOCX / MD / HTML / TXT)" })]
						})]
					}, session.id);
				})
			}),
			activeExportSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatExportModal, {
				open: true,
				session: activeExportSession,
				onClose: () => setActiveExportSession(null),
				onExported: (doc) => {
					onExported(doc);
				}
			})
		]
	});
}
// src/components/documents/DocumentStudioModule.tsx
var NAV_ITEMS = [
	{
		id: "dashboard",
		label: "Overview",
		icon: LayoutDashboard
	},
	{
		id: "create",
		label: "Create New",
		icon: FilePlus2
	},
	{
		id: "presentation",
		label: "Presentations",
		icon: Presentation
	},
	{
		id: "edit",
		label: "Edit & PDF",
		icon: PenLine
	},
	{
		id: "convert",
		label: "Convert Files",
		icon: ArrowRightLeft
	},
	{
		id: "analyze",
		label: "Analyze Docs",
		icon: FileSearch
	},
	{
		id: "chat-export",
		label: "Chat to Doc",
		icon: MessageSquareText
	},
	{
		id: "assistant",
		label: "AI Assistant",
		icon: Sparkles
	},
	{
		id: "documents",
		label: "My Documents",
		icon: FolderOpen
	},
	{
		id: "templates",
		label: "Templates",
		icon: LayoutTemplate
	}
];
function DocumentStudioModule({ sessions }) {
	const [activeTab, setActiveTab] = (0, import_react.useState)("dashboard");
	const [documents, setDocuments] = (0, import_react.useState)([]);
	const [folders, setFolders] = (0, import_react.useState)([]);
	const [loadingVault, setLoadingVault] = (0, import_react.useState)(true);
	const [previewDoc, setPreviewDoc] = (0, import_react.useState)(null);
	const [editingDoc, setEditingDoc] = (0, import_react.useState)(null);
	const [creatorFormat, setCreatorFormat] = (0, import_react.useState)("auto");
	const [creatorPrompt, setCreatorPrompt] = (0, import_react.useState)("");
	const [selectedTemplateId, setSelectedTemplateId] = (0, import_react.useState)(null);
	const [cloudUser, setCloudUser] = (0, import_react.useState)(() => auth.currentUser);
	const [syncingCloud, setSyncingCloud] = (0, import_react.useState)(false);
	const [cloudNote, setCloudNote] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		return onAuthStateChanged(auth, (u) => setCloudUser(u));
	}, []);
	const refreshVault = (0, import_react.useCallback)(async () => {
		setLoadingVault(true);
		try {
			const data = await fetchVaultFiles();
			setDocuments(data.documents || []);
			setFolders(data.folders || []);
		} catch {} finally {
			setLoadingVault(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		refreshVault();
	}, [refreshVault]);
	const handleDocumentSaved = (0, import_react.useCallback)((doc) => {
		setDocuments((prev) => {
			return prev.some((d) => d.id === doc.id) ? prev.map((d) => d.id === doc.id ? doc : d) : [doc, ...prev];
		});
		if (cloudUser) syncDocumentMetaToCloud(cloudUser, doc).catch(() => {});
	}, [cloudUser]);
	const handleDocumentDeleted = (0, import_react.useCallback)((docId) => {
		setDocuments((prev) => prev.filter((d) => d.id !== docId));
		setPreviewDoc((prev) => prev?.id === docId ? null : prev);
		if (cloudUser) deleteCloudDocumentMeta(cloudUser, docId).catch(() => {});
	}, [cloudUser]);
	const handleFolderCreated = (0, import_react.useCallback)((folder) => {
		setFolders((prev) => [...prev, folder]);
		if (cloudUser) syncFolderToCloud(cloudUser, folder).catch(() => {});
	}, [cloudUser]);
	const handleToggleCloudSync = async () => {
		setCloudNote(null);
		if (cloudUser) {
			await signOutMedicalAccount();
			setCloudNote("Cloud sync disconnected.");
			return;
		}
		setSyncingCloud(true);
		try {
			const user = await signInWithGoogle();
			await Promise.all([...folders.slice(0, 10).map((f) => syncFolderToCloud(user, f).catch(() => {})), ...documents.slice(0, 20).map((d) => syncDocumentMetaToCloud(user, d).catch(() => {}))]);
			setCloudNote("Synced with your cloud workspace.");
		} catch {
			setCloudNote("Cloud sign-in cancelled.");
		} finally {
			setSyncingCloud(false);
		}
	};
	const handleNavigate = (tab, presetFormat) => {
		if (presetFormat) setCreatorFormat(presetFormat);
		setActiveTab(tab);
	};
	const handleEditDocument = (doc) => {
		setEditingDoc(doc);
		setPreviewDoc(null);
		setActiveTab("edit");
	};
	const handleRegenerateDocument = (doc) => {
		setCreatorFormat(doc.format);
		setCreatorPrompt(`Create an enhanced, publication-ready version of "${doc.name.replace(/\.[^.]+$/, "")}". ${doc.summary || ""}`);
		setPreviewDoc(null);
		setActiveTab("create");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-full w-full flex flex-col bg-[#F7FAFF] dark:bg-[#070B14] text-slate-900 dark:text-slate-100 overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shrink-0 border-b border-blue-100 dark:border-white/10 bg-white/95 dark:bg-[#0C1322]/95 backdrop-blur-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 sm:px-6 pt-3 pb-2 flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-8 h-8 rounded-xl bg-gradient-to-br from-[#1D4ED8] to-[#06B6D4] text-white flex items-center justify-center shadow-xs",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentSparkleIcon, { className: "w-4 h-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-white leading-tight",
							children: "METIS DOCUMENT STUDIO"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-slate-500 dark:text-cyan-300/80",
							children: "Your Ideas. Your Documents. Created by AI."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							cloudNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden md:inline text-[11px] text-[#1D4ED8] dark:text-cyan-300",
								children: cloudNote
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void refreshVault(),
								title: "Refresh documents",
								className: "p-2 rounded-xl border border-blue-100 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-slate-600 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-cyan-300 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${loadingVault ? "animate-spin" : ""}` })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleToggleCloudSync(),
								disabled: syncingCloud,
								className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${cloudUser ? "border-cyan-400/40 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300" : "border-blue-200 dark:border-white/12 bg-white dark:bg-[#0F172A] text-slate-700 dark:text-slate-200 hover:border-[#1D4ED8]"}`,
								children: [syncingCloud ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : cloudUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudOff, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cloudUser ? "Cloud Synced" : "Cloud Sync" })]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Document Studio workspaces",
					className: "px-4 sm:px-6 pb-2.5 flex items-center gap-1 overflow-x-auto no-scrollbar",
					children: NAV_ITEMS.map((item) => {
						const Icon = item.icon;
						const active = activeTab === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveTab(item.id),
							className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${active ? "bg-[#1D4ED8] text-white shadow-xs" : "text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-white/[0.05] hover:text-[#1D4ED8] dark:hover:text-cyan-300"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }),
								item.id === "documents" && documents.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[10px] tabular-nums px-1.5 py-0.2 rounded-md ${active ? "bg-white/20 text-white" : "bg-blue-100/80 dark:bg-white/10 text-[#1D4ED8] dark:text-cyan-300"}`,
									children: documents.length
								})
							]
						}, item.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 lg:px-8 pt-6",
				children: [
					activeTab === "dashboard" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentDashboardView, {
						documents,
						onNavigate: handleNavigate,
						onPreview: setPreviewDoc,
						onEditDoc: handleEditDocument,
						onPickTemplate: (templateId) => {
							setSelectedTemplateId(templateId);
							setActiveTab("templates");
						}
					}),
					activeTab === "create" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentCreatorView, {
						initialFormat: creatorFormat,
						initialPrompt: creatorPrompt,
						onCreated: handleDocumentSaved,
						onPreview: setPreviewDoc,
						onEditDoc: handleEditDocument
					}),
					activeTab === "presentation" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PresentationDesignerView, {
						sessions,
						onCreated: handleDocumentSaved,
						onPreview: setPreviewDoc
					}),
					activeTab === "edit" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentEditorView, {
						documents,
						initialDoc: editingDoc,
						onClearInitialDoc: () => setEditingDoc(null),
						onDocumentSaved: handleDocumentSaved,
						onPreview: setPreviewDoc
					}),
					activeTab === "convert" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentConverterView, {
						documents,
						onConverted: handleDocumentSaved,
						onPreview: setPreviewDoc
					}),
					activeTab === "analyze" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentAnalyzerView, {
						documents,
						onCreated: handleDocumentSaved,
						onPreview: setPreviewDoc
					}),
					activeTab === "chat-export" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatToDocumentView, {
						sessions,
						onExported: handleDocumentSaved
					}),
					activeTab === "assistant" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiDocumentAssistantView, {
						documents,
						sessions,
						onDocumentCreated: handleDocumentSaved,
						onPreview: setPreviewDoc,
						onEditDoc: handleEditDocument
					}),
					activeTab === "documents" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyDocumentsView, {
						documents,
						folders,
						onRefresh: refreshVault,
						onDocumentSaved: handleDocumentSaved,
						onDocumentDeleted: handleDocumentDeleted,
						onFolderCreated: handleFolderCreated,
						onPreview: setPreviewDoc,
						onEditDoc: handleEditDocument
					}),
					activeTab === "templates" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TemplatesLibraryView, {
						initialTemplateId: selectedTemplateId,
						onCreated: handleDocumentSaved,
						onPreview: setPreviewDoc
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentPreviewModal, {
				doc: previewDoc,
				onClose: () => setPreviewDoc(null),
				onEdit: handleEditDocument,
				onRegenerate: handleRegenerateDocument,
				onDelete: async (doc) => {
					try {
						await deleteDocumentFile(doc.id);
						handleDocumentDeleted(doc.id);
					} catch {}
				}
			})
		]
	});
}
export { DocumentStudioModule };
