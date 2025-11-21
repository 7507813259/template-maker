"use client";
import { useState, useRef, useEffect } from "react";

export default function TemplatePreview({ image, template }) {
  const [processedImage, setProcessedImage] = useState(null);
  const canvasRef = useRef(null);

  const applyTemplate = () => {
    if (!image || !template || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const userImage = new Image();
    const templateImage = new Image();

    userImage.onload = () => {
      templateImage.onload = () => {
        canvas.width = userImage.width;
        canvas.height = userImage.height;

        ctx.drawImage(userImage, 0, 0, canvas.width, canvas.height);

        applyTemplateOverlay(ctx, templateImage, canvas.width, canvas.height);

        setProcessedImage(canvas.toDataURL("image/png"));
      };

      templateImage.src = template.preview;
    };

    userImage.src = image.url;
  };

  const applyTemplateOverlay = (ctx, templateImage, width, height) => {
    // Different template application methods based on template type
    switch (template.type) {
      case "frame":
        applyFrameTemplate(ctx, templateImage, width, height);
        break;
      case "overlay":
        applyOverlayTemplate(ctx, templateImage, width, height);
        break;
      case "watermark":
        applyWatermarkTemplate(ctx, templateImage, width, height);
        break;
      default:
        // Default: overlay the template image with transparency
        applyDefaultTemplate(ctx, templateImage, width, height);
    }
  };

  const applyFrameTemplate = (ctx, templateImage, width, height) => {
    // For frame templates, we assume the template has transparent center
    // Scale template to fit the image while maintaining aspect ratio
    const scale = Math.max(
      width / templateImage.width,
      height / templateImage.height
    );
    const scaledWidth = templateImage.width * scale;
    const scaledHeight = templateImage.height * scale;
    const x = (width - scaledWidth) / 2;
    const y = (height - scaledHeight) / 2;

    ctx.drawImage(templateImage, x, y, scaledWidth, scaledHeight);
  };

  const applyOverlayTemplate = (ctx, templateImage, width, height) => {
    // For overlay templates, stretch to fit exactly
    ctx.drawImage(templateImage, 0, 0, width, height);
  };

  const applyWatermarkTemplate = (ctx, templateImage, width, height) => {
    // For watermark, place in bottom right corner with reduced opacity
    const watermarkSize = Math.min(width, height) * 0.2;
    const x = width - watermarkSize - 20;
    const y = height - watermarkSize - 20;

    ctx.save();
    ctx.globalAlpha = 0.7;
    ctx.drawImage(templateImage, x, y, watermarkSize, watermarkSize);
    ctx.restore();
  };

  const applyDefaultTemplate = (ctx, templateImage, width, height) => {
    // Default: center the template and scale to fit within image bounds
    const scale = Math.min(
      width / templateImage.width,
      height / templateImage.height,
      1 // Don't scale up
    );
    const scaledWidth = templateImage.width * scale;
    const scaledHeight = templateImage.height * scale;
    const x = (width - scaledWidth) / 2;
    const y = (height - scaledHeight) / 2;

    ctx.drawImage(templateImage, x, y, scaledWidth, scaledHeight);
  };

  // Enhanced template application with more options
  const applyAdvancedTemplate = () => {
    if (!image || !template || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const userImage = new Image();
    const templateImage = new Image();

    userImage.onload = () => {
      templateImage.onload = () => {
        // Set canvas dimensions
        canvas.width = userImage.width;
        canvas.height = userImage.height;

        // Draw user image
        ctx.drawImage(userImage, 0, 0, canvas.width, canvas.height);

        // Apply template based on its properties
        if (template.applyMode === "frame") {
          // Frame mode: template acts as a border/frame
          applyFrameMode(ctx, templateImage, canvas.width, canvas.height);
        } else if (template.applyMode === "overlay") {
          // Overlay mode: template is placed over the image
          applyOverlayMode(ctx, templateImage, canvas.width, canvas.height);
        } else if (template.applyMode === "background") {
          // Background mode: template is behind the image
          applyBackgroundMode(
            ctx,
            templateImage,
            userImage,
            canvas.width,
            canvas.height
          );
        } else {
          // Auto-detect based on template dimensions
          applyAutoMode(
            ctx,
            templateImage,
            userImage,
            canvas.width,
            canvas.height
          );
        }

        setProcessedImage(canvas.toDataURL("image/png"));
      };
      templateImage.src = template.preview;
    };
    userImage.src = image.url;
  };

  const applyFrameMode = (ctx, templateImage, width, height) => {
    // Scale template to cover the entire image
    const scale = Math.max(
      width / templateImage.width,
      height / templateImage.height
    );
    const scaledWidth = templateImage.width * scale;
    const scaledHeight = templateImage.height * scale;
    const x = (width - scaledWidth) / 2;
    const y = (height - scaledHeight) / 2;

    ctx.drawImage(templateImage, x, y, scaledWidth, scaledHeight);
  };

  const applyOverlayMode = (ctx, templateImage, width, height) => {
    // Stretch template to fit exactly over the image
    ctx.globalAlpha = template.opacity || 0.5;
    ctx.drawImage(templateImage, 0, 0, width, height);
    ctx.globalAlpha = 1.0;
  };

  const applyBackgroundMode = (
    ctx,
    templateImage,
    userImage,
    width,
    height
  ) => {
    // Draw template first, then user image on top
    const scale = Math.max(
      width / templateImage.width,
      height / templateImage.height
    );
    const scaledWidth = templateImage.width * scale;
    const scaledHeight = templateImage.height * scale;
    const x = (width - scaledWidth) / 2;
    const y = (height - scaledHeight) / 2;

    ctx.drawImage(templateImage, x, y, scaledWidth, scaledHeight);
    ctx.drawImage(userImage, 0, 0, width, height);
  };

  const applyAutoMode = (ctx, templateImage, userImage, width, height) => {
    // Auto-detect: if template has transparency, use as overlay
    // Otherwise, use as frame
    ctx.drawImage(userImage, 0, 0, width, height);

    // Try to detect if template has transparent areas
    // For now, we'll assume PNG templates with transparency should be overlayed
    const isPNG = template.preview.toLowerCase().includes(".png");

    if (isPNG) {
      // For PNG, overlay with some opacity
      ctx.globalAlpha = 0.8;
      const scale = Math.min(
        width / templateImage.width,
        height / templateImage.height,
        1
      );
      const scaledWidth = templateImage.width * scale;
      const scaledHeight = templateImage.height * scale;
      const x = (width - scaledWidth) / 2;
      const y = (height - scaledHeight) / 2;

      ctx.drawImage(templateImage, x, y, scaledWidth, scaledHeight);
      ctx.globalAlpha = 1.0;
    } else {
      // For other formats, use as frame
      applyFrameMode(ctx, templateImage, width, height);
    }
  };

  const downloadImage = () => {
    if (processedImage) {
      const link = document.createElement("a");
      link.download = `template-${image.name.replace(/\.[^/.]+$/, "")}.png`;
      link.href = processedImage;
      link.click();
    }
  };
  useEffect(() => {
    if (image && template) {
      applyTemplate();
    }
  }, [image, template]);

  return (
    <section className="preview-section">
      <h2>Preview & Adjust</h2>

      <div className="preview-controls">
        <button
          className="btn"
          onClick={applyTemplate}
          disabled={!image || !template}
        >
          Apply Template (Simple)
        </button>

        <button
          className="btn"
          onClick={applyAdvancedTemplate}
          disabled={!image || !template}
        >
          Apply Template (Advanced)
        </button>

        <button
          className="btn btn-secondary"
          onClick={downloadImage}
          disabled={!processedImage}
        >
          Download Result
        </button>
      </div>

      <div className="preview-info">
        {template && (
          <div className="template-details">
            <h4>Selected Template: {template.name}</h4>
            <p>Mode: {template.applyMode || "Auto-detection"}</p>
          </div>
        )}
      </div>

      <div className="preview-container">
        <div className="image-preview">
          <h3>Original Image</h3>
          {image && (
            <img src={image.url} alt="Original" className="preview-image" />
          )}
        </div>

        <div className="image-preview">
          <h3>With Template</h3>
          {processedImage ? (
            <img
              src={processedImage}
              alt="With Template"
              className="preview-image"
            />
          ) : (
            <div className="placeholder">
              <p>Select a template and apply to see preview</p>
            </div>
          )}
        </div>
      </div>

      {/* Hidden canvas for processing */}
      <canvas ref={canvasRef} style={{ display: "none" }} />
    </section>
  );
}
