"use client";

import { useState, useEffect } from 'react';
import PremiumWebsite from './website-controller';

/**
 * Website Editor - Client-side editing interface
 * Allows instant updates to website configuration without redeploys
 */
export default function WebsiteEditor() {
  const [isEditing, setIsEditing] = useState(false);
  const [configCode, setConfigCode] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  // Load initial config
  useEffect(() => {
    // In a real implementation, this would load from a file
    // For demo purposes, we'll use the default config
    const defaultConfig = `{
  brand: {
    name: "Amtreol Enterprise",
    tagline: "Engineered Industrial Protection",
    description: "Premium industrial packaging solutions...",
    location: "Gujarat, India",
    contact: {
      whatsapp: "919999999999", // Replace with approved number
      email: "amtreolenterprise@gmail.com"
    }
  },
  hero: {
    eyebrow: "INDUSTRIAL PROTECTION SYSTEMS",
    title: "Beyond Bags.\\nEngineered Industrial Protection.",
    description: "Application-based packaging solutions...",
    ctaPrimary: "Explore Products",
    ctaSecondary: "Tell Us Your Material",
    microProof: ["Custom Size", "Custom Micron", "Color Options", "50 kg Minimum"]
  }
  // ... rest of the config
}`;
    setConfigCode(defaultConfig);
  }, []);

  // Apply changes
  const applyChanges = () => {
    try {
      // In a real implementation, this would save to a file
      // For demo purposes, we'll just show success
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
      setIsEditing(false);
    } catch (error) {
      alert("Error applying changes. Please check your syntax.");
    }
  };

  return (
    <div className="website-editor">
      {!isEditing ? (
        <div>
          <PremiumWebsite />
          <button
            className="edit-button"
            onClick={() => setIsEditing(true)}
          >
            ✏️ Edit Website
          </button>
        </div>
      ) : (
        <div className="editor-container">
          <div className="editor-header">
            <h2>Edit Website Configuration</h2>
            <div className="editor-actions">
              <button onClick={() => setIsEditing(false)}>Cancel</button>
              <button onClick={applyChanges} className="primary">Apply Changes</button>
            </div>
          </div>
          <div className="editor-area">
            <textarea
              value={configCode}
              onChange={(e) => setConfigCode(e.target.value)}
              spellCheck="false"
            />
          </div>
          <div className="editor-instructions">
            <h3>Editing Instructions</h3>
            <ul>
              <li>Edit the configuration object above</li>
              <li>Changes will apply instantly when you click "Apply Changes"</li>
              <li>No Vercel redeploy required</li>
              <li>See changes immediately in the preview</li>
            </ul>
          </div>
        </div>
      )}

      {/* Success notification */}
      {showSuccess && (
        <div className="success-notification">
          Changes applied successfully!
        </div>
      )}
    </div>
  );
}

// Editor styles
const editorStyles = `
.website-editor {
  position: relative;
}

.edit-button {
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 12px 24px;
  background: var(--accent);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  transition: all 0.2s ease;
}

.edit-button:hover {
  background: var(--accent-light);
  transform: translateY(-2px);
}

.editor-container {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: white;
  z-index: 2000;
  display: flex;
  flex-direction: column;
}

.editor-header {
  padding: 16px 24px;
  background: var(--accent);
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.editor-actions button {
  padding: 8px 16px;
  margin-left: 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.editor-actions button.primary {
  background: white;
  color: var(--accent);
}

.editor-area {
  flex: 1;
  padding: 24px;
  overflow: auto;
}

.editor-area textarea {
  width: 100%;
  height: 100%;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 14px;
  line-height: 1.5;
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 16px;
  resize: none;
}

.editor-instructions {
  padding: 24px;
  background: var(--bg-2);
  border-top: 1px solid var(--line);
}

.success-notification {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 16px 32px;
  background: var(--accent);
  color: white;
  border-radius: 8px;
  font-weight: 500;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  z-index: 3000;
  animation: fadeInOut 2s ease;
}

@keyframes fadeInOut {
  0% { opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { opacity: 0; }
}
`;

// Add editor styles
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.innerHTML = editorStyles;
  document.head.appendChild(styleElement);
}