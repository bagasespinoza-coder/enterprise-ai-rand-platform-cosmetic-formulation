import axios from "axios";

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// --- DATA DUMMY (MOCK DATA) ---
const MOCK_RESULT = {
    id: "res-7782",
    prediction: {
        name: "Ascorbyl Glucoside Alpha",
        formula: "C12H18O11",
        smiles: "C(C(C1C(C(C(C(O1)OC2C(C(C(OC2CO)O)O)O)O)O)O)O)O",
        description: "A stable form of Vitamin C combined with glucose. It is highly resistant to oxidation and provides superior skin-brightening properties compared to pure L-Ascorbic Acid.",
        dosage: "0.5% - 2.0%",
        contraindications: ["Formula with pH above 7.0", "Presence of heavy metal ions"],
        safetyNotes: "GRAS (Generally Recognized as Safe), Non-irritating.",
        usageGuidelines: "Stable in water phase. Add during the cooling phase (below 40°C).",
        properties: "Molecular Weight: 338.26 | LogP: -4.1 | Form: White Powder"
    },
    recommendations: [
        {
            name: "Ethyl Ascorbic Acid",
            formula: "C8H12O6",
            smiles: "CCOC1=C(C(=O)OC1C(CO)O)O",
            justification: "Highly stable ether derivative of Vitamin C with both water and oil solubility.",
            properties: "Purity: >98% | Stability: Excellent",
            pros: ["Easy to formulate", "Fast absorption"],
            cons: ["Higher raw material cost"],
            priceRange: "$$$"
        },
        {
            name: "Bakuchiol Bio-Active",
            formula: "C18H24O",
            smiles: "CC1=CC=C(C=C1)C(C)(C)CCC=C(C)C",
            justification: "A natural, plant-based alternative that provides retinol-like benefits without the typical irritation.",
            properties: "Purity: 99% | Source: Psoralea Corylifolia",
            pros: ["100% Plant-derived", "Pregnancy safe"],
            cons: ["Higher dosage needed for deep wrinkles"],
            priceRange: "$$"
        },
        // --- REKOMENDASI KE-3 UNTUK HASIL REKOMENDASI ---
        {
            name: "Ceramide NP Complex",
            formula: "C18H37NO3",
            smiles: "CCCCCCCCCCCCCCCCCC(=O)NC(CO)C(O)CCCCCCCCCCCCC",
            justification: "Replenishes skin barrier lipids, crucial for maintaining hydration when using high-potency Vitamin C.",
            properties: "Purity: 95% | Type: Barrier Repair | Form: Wax-like",
            pros: ["Strengthens skin barrier", "Prevents TEWL"],
            cons: ["Hard to dissolve without proper emulsifiers"],
            priceRange: "$$$"
        }
    ],
    date: "Jan 8, 2026",
    time: "21:30"
};

const MOCK_HISTORY_LIST = [
    {
        id: "hist-001",
        title: "Ascorbyl Glucoside Alpha",
        prediction: MOCK_RESULT.prediction,
        recommendations: MOCK_RESULT.recommendations,
        date: "Jan 8, 2026",
        time: "21:30"
    },
    {
        id: "hist-002",
        title: "Niacinamide Pure-X",
        prediction: {
            name: "Niacinamide Pure-X",
            formula: "C6H6N2O",
            smiles: "C1=CC(=CN=C1)C(=O)N",
            description: "High-purity Vitamin B3 optimized for barrier repair and sebum regulation.",
            dosage: "2.0% - 5.0%",
            contraindications: ["Not compatible with L-Ascorbic Acid at low pH"],
            safetyNotes: "Safe for sensitive skin.",
            usageGuidelines: "Water soluble, add to water phase below 60°C.",
            properties: "MW: 122.12 | Purity: 99.9% | pH (10% sol): 6.0-7.5"
        },
        recommendations: [
            {
                name: "Zinc PCA Catalyst",
                formula: "C12H14N2O4Zn",
                smiles: "C1=CC(=CN=C1)C(=O)[N-].C1=CC(=CN=C1)C(=O)[N-].[Zn+2]",
                justification: "Enhances sebum control and provides anti-microbial benefits.",
                properties: "Purity: 98.5% | Form: White Powder",
                pros: ["Superior Oil Control", "Anti-microbial"],
                cons: ["Drying in high concentrations"],
                priceRange: "$$"
            },
            // --- REKOMENDASI KE-2 UNTUK HISTORY NIACINAMIDE ---
            {
                name: "Green Tea Extract (EGCG)",
                formula: "C22H18O11",
                smiles: "C1=CC(=C(C=C1C2C(CC3=C(O2)C=C(C=C3O)O)OC(=O)C4=CC(=C(C(=C4)O)O)O)O)O",
                justification: "Potent antioxidant that works synergistically with Niacinamide to soothe redness.",
                properties: "Polyphenols: >95% | Type: Antioxidant",
                pros: ["Calming effect", "UV damage repair"],
                cons: ["Sensitive to oxidation"],
                priceRange: "$$"
            }
        ],
        date: "Jan 7, 2026",
        time: "09:15"
    }
];

// --- API SERVICES (PORTFOLIO VERSION) ---

export const authAPI = {
    login: async (email, password) => {
        await sleep(1000); // Simulasi proses login
        return {
            access_token: "mock-jwt-token-for-portfolio",
            user: {
                full_name: "Lead Researcher",
                email: email
            }
        };
    },
    register: async (userData) => {
        await sleep(1000);
        return { success: true, message: "Account created successfully" };
    }
};

export const dataAPI = {
    getRecommendation: async (payload) => {
        console.log("Mocking AI Analysis for prompt:", payload.prompt);
        await sleep(4000); 
        
        return MOCK_RESULT;
    },

    getHistory: async () => {
        await sleep(800);
        return MOCK_HISTORY_LIST;
    },

    deleteHistory: async (id) => {
        await sleep(1000); 
        console.log(`Mock: Data dengan ID ${id} berhasil dihapus dari sistem.`);
        return { success: true };
    }
};