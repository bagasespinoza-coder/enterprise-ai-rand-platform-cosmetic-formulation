import React, {useState, useRef} from "react";
import { dataAPI } from "../api";
import { FaSearch, FaShieldAlt, FaAtom, FaFileContract } from "react-icons/fa";
import ErrorModal from "./ErrorModal";

function InputPrompt({onSearchSuccess}) {
    const [prompt, setPrompt] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const bottomRef = useRef(null);

    const [showError, setShowError] = useState(false); 
    const [errorMessage, setErrorMessage] = useState('');

    const suggestions = [
        "High-stability Vitamin C Derivative",
        "Non-comedogenic Moisturizer Base",
        "Eco-friendly Surfactant for Shampoo",
        "Natural Retinol Alternative"
    ];

    async function handleFind() {
        if (!prompt.trim()) return;

        window.scrollTo({ top: 0, behavior: "smooth" });
        setIsLoading(true);

        try {
            const payload = { prompt: prompt };
            
            const data = await dataAPI.getRecommendation(payload);

            console.log("Mock Data Loaded:", data);         
            onSearchSuccess(data);
            
        } catch (error) {
            console.error("Search Error:", error); 
            setErrorMessage("System busy. Please try again later."); 
            setShowError(true); 
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleFind();
        }
    };

    return (
        <div className="page-input-criteria animate-fade-in">
            {showError && <ErrorModal message={errorMessage} onClose={() => setShowError(false)} />}
            <div className="hero-section">
                <h1>AI Formulation Assistant</h1>
                <p className="hero-subtitle">Translate natural language into precise chemical formulations.</p>
            </div>
            
            <div className="input-container">    
                <div className="prompt-label-row">
                    <span style={{color: '#ccc', fontSize: '0.9rem'}}>Describe your target compound:</span>
                </div>

                <div className="prompt-bar-wrapper">
                    <textarea 
                        className="prompt-textarea"
                        placeholder="Contoh: Saya butuh turunan Vitamin C yang stabil dan larut dalam air..."
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={handleKeyDown}
                        rows={4} 
                    />
                </div>

                <div className="suggestions-wrapper">
                    <span className="suggestion-label">Try asking:</span>
                    <div className="chips-container">
                        {suggestions.map((text, idx) => (
                            <button 
                                key={idx} 
                                className="suggestion-chip"
                                onClick={() => setPrompt(text)}
                            >
                                {text}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="button-group-right">                   
                    <button 
                        onClick={handleFind} 
                        className="btn-icon btn-find"
                        disabled={!prompt.trim() || isLoading} 
                    >
                        {isLoading ? <span className="loader-spin">Processing....</span> : <><FaSearch style={{marginRight: 8}}/> Generate Compound</>}
                    </button>
                </div>

                <div className="features-grid">
                    <div className="feature-item">
                        <FaShieldAlt className="feat-icon"/>
                        <span>Safety tested</span>
                    </div>
                    <div className="feature-item">
                        <FaAtom className="feat-icon"/>
                        <span>Molecular Stability</span>
                    </div>
                    <div className="feature-item">
                        <FaFileContract className="feat-icon"/>
                        <span>Patent Free</span>
                    </div>
                </div>

                <div ref={bottomRef}></div>
            </div>
        </div>
    );
}
export default InputPrompt;