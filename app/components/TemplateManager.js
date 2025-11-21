"use client";
import { useState, useEffect } from "react";

export default function TemplateManager() {
  const [customTemplates, setCustomTemplates] = useState([]);
  const [newTemplate, setNewTemplate] = useState({
    name: "",
    description: "",
    file: null,
    preview: null,
  });

  // Load custom templates on component mount
  useEffect(() => {
    const savedTemplates = localStorage.getItem("customTemplates");
    if (savedTemplates) {
      try {
        const parsed = JSON.parse(savedTemplates);

        // 🔥 Fix: defer state update to avoid synchronous setState
        queueMicrotask(() => {
          setCustomTemplates(parsed);
        });
      } catch (error) {
        console.error("Error loading custom templates:", error);
      }
    }
  }, []);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      setNewTemplate((prev) => ({
        ...prev,
        file: file,
        preview: url,
      }));
    } else {
      alert("Please select an image file");
    }
  };

  const addTemplate = () => {
    if (newTemplate.name && newTemplate.file) {
      const template = {
        id: Date.now(),
        name: newTemplate.name,
        description: newTemplate.description,
        preview: newTemplate.preview,
      };

      const updatedTemplates = [...customTemplates, template];
      setCustomTemplates(updatedTemplates);

      // Save to localStorage
      localStorage.setItem("customTemplates", JSON.stringify(updatedTemplates));

      // Reset form
      setNewTemplate({
        name: "",
        description: "",
        file: null,
        preview: null,
      });

      alert(
        "Template added successfully! Refresh the page to see it in the gallery."
      );
    } else {
      alert("Please provide template name and image");
    }
  };

  const removeTemplate = (id) => {
    if (confirm("Are you sure you want to remove this template?")) {
      const updatedTemplates = customTemplates.filter((t) => t.id !== id);
      setCustomTemplates(updatedTemplates);
      localStorage.setItem("customTemplates", JSON.stringify(updatedTemplates));
    }
  };

  return (
    <section className="manager-section">
      <h2>Manage Templates</h2>

      <div className="add-template-form">
        <h3>Add New Template</h3>
        <div className="form-group">
          <label>Template Name:</label>
          <input
            type="text"
            placeholder="Enter template name"
            value={newTemplate.name}
            onChange={(e) =>
              setNewTemplate((prev) => ({ ...prev, name: e.target.value }))
            }
          />
        </div>
        <div className="form-group">
          <label>Description:</label>
          <textarea
            placeholder="Enter template description"
            value={newTemplate.description}
            onChange={(e) =>
              setNewTemplate((prev) => ({
                ...prev,
                description: e.target.value,
              }))
            }
          />
        </div>
        <div className="form-group">
          <label>Template Image:</label>
          <input type="file" accept="image/*" onChange={handleFileUpload} />
        </div>
        {newTemplate.preview && (
          <div className="template-preview-small">
            <p>Preview:</p>
            <img src={newTemplate.preview} alt="Preview" />
          </div>
        )}
        <button
          className="btn"
          onClick={addTemplate}
          disabled={!newTemplate.name || !newTemplate.file}
        >
          Add Template
        </button>
      </div>

      <div className="custom-templates">
        <h3>Your Custom Templates ({customTemplates.length})</h3>
        {customTemplates.length === 0 ? (
          <p>No custom templates yet. Add your first template above!</p>
        ) : (
          <div className="templates-grid">
            {customTemplates.map((template) => (
              <div key={template.id} className="template-card">
                <div className="template-preview">
                  <img src={template.preview} alt={template.name} />
                </div>
                <div className="template-info">
                  <h4>{template.name}</h4>
                  <p>{template.description}</p>
                  <button
                    className="btn btn-danger"
                    onClick={() => removeTemplate(template.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
