export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  expires?: string;
  credentialId?: string;
  verifyUrl?: string;
  skills?: string[];
  summary?: string;
  image?: string; // Place files inside public/certifications/
  imageAlt?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "caiep-l2",
    title: "CAIEP - Certified AI Engineer Professional Level 2",
    issuer: "Noob Dev",
    date: "Jun 2026",
    expires: "Jun 2027",
    credentialId: "CRD-TZ8S9AWK",
    skills: [
      "Retrieval-Augmented Generation (RAG)",
      "Vector Databases",
      "AI Agents",
    ],
    summary:
      "Recognizes advanced expertise in designing and developing production-ready AI systems including RAG, vector databases, AI agents, tool orchestration, prompt engineering, memory systems, and scalable AI application architecture.",
    image: "/certifications/caiep-l2.png",
    imageAlt: "CAIEP - Certified AI Engineer Professional Level 2 badge",
  },
  {
    id: "caiep-l1",
    title: "CAIEP - Certified AI Engineer Professional Level 1",
    issuer: "Noob Dev",
    date: "May 2026",
    expires: "May 2028",
    credentialId: "CRD-C3ALAKDH",
    skills: ["AI Engineering Fundamentals", "Large Language Models (LLMs)"],
    image: "/certifications/caiep-l1.png",
    imageAlt: "CAIEP - Certified AI Engineer Professional Level 1 badge",
  },
  {
    id: "cmle-l3",
    title: "CMLE-Digital Badge - L3_Silver_Class",
    issuer: "Noob Dev",
    date: "Apr 2026",
    credentialId: "3a729941-4692-44f5-99a9-ed964f6545a0",
    skills: ["Machine Learning", "Machine Learning Algorithms"],
    image: "/certifications/cmle-l3.png",
    imageAlt: "CMLE-Digital Badge - L3 Silver Class",
  },
  {
    id: "cmle-l2",
    title: "CMLE - Certified Machine Learning Engineer L2",
    issuer: "United Latino Students Association",
    date: "Mar 2026",
    credentialId: "2c4cf6e0-820c-49c6-b7c9-ca70fb4ab16c",
    image: "/certifications/cmle-l2.png",
    imageAlt: "CMLE - Certified Machine Learning Engineer L2 certificate",
  },
  {
    id: "cmle-l1",
    title: "CMLE - Certified Machine Learning Engineer",
    issuer: "United Latino Students Association",
    date: "Feb 2026",
    credentialId: "c57a623e-bd80-4cd2-aee0-b8f3b5833c92",
    image: "/certifications/cmle-l1.png",
    imageAlt: "CMLE - Certified Machine Learning Engineer certificate",
  },
  {
    id: "lseg-cpp",
    title: "Certificate of Completion C++ programming fundamentals",
    issuer: "LSEG",
    date: "Aug 2024",
    skills: ["C++", "Programming Fundamentals"],
    //image: "/certifications/lseg-cpp.png",
    imageAlt: "LSEG Certificate of Completion C++ programming fundamentals",
  },
];
