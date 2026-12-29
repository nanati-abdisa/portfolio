"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { Camera, RotateCcw } from "lucide-react";
import {
  DEFAULT_PROFILE_IMAGE,
  PROFILE_IMAGE_ALT,
  PROFILE_STORAGE_KEY,
} from "@/data/profile";

const PHOTO_EVENT = "nanati-profile-photo-change";

function subscribe(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(PHOTO_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PHOTO_EVENT, callback);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(PROFILE_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

function getServerSnapshot() {
  return "";
}

function resizeImageToDataUrl(file, maxSize = 800) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== "string") {
        reject(new Error("Invalid image data."));
        return;
      }

      const img = new window.Image();
      img.onerror = () => resolve(result);
      img.onload = () => {
        const largestSide = Math.max(img.width, img.height);
        if (largestSide <= maxSize) {
          resolve(result);
          return;
        }
        const scale = maxSize / largestSide;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.88));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export default function ProfileAvatar() {
  const fileInputRef = useRef(null);
  const storedPhoto = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const [sessionPhoto, setSessionPhoto] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const activePhoto = sessionPhoto || storedPhoto || DEFAULT_PROFILE_IMAGE;
  const hasCustomPhoto = Boolean(sessionPhoto || storedPhoto);

  const handleTriggerUpload = () => {
    setStatusMessage("");
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setStatusMessage("Please select an image file.");
      return;
    }

    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setSessionPhoto(dataUrl);
      try {
        window.localStorage.setItem(PROFILE_STORAGE_KEY, dataUrl);
        window.dispatchEvent(new Event(PHOTO_EVENT));
        setStatusMessage("Photo updated");
      } catch {
        setStatusMessage("Preview updated (too large to save across reloads)");
      }
    } catch {
      setStatusMessage("Could not load selected image.");
    }
  };

  const handleResetPhoto = () => {
    setSessionPhoto("");
    setStatusMessage("");
    try {
      window.localStorage.removeItem(PROFILE_STORAGE_KEY);
      window.dispatchEvent(new Event(PHOTO_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="profile-avatar-stack">
      <div className="portrait-simple-wrap">
        <div className="portrait-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activePhoto}
            alt={PROFILE_IMAGE_ALT}
            className="portrait-img"
            width={560}
            height={560}
          />
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="portrait-file-input"
          aria-label="Upload new profile photo"
        />

        <button
          type="button"
          className="portrait-change-btn"
          onClick={handleTriggerUpload}
          aria-label="Change profile photo"
          title="Change photo"
        >
          <Camera size={17} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <div className="portrait-controls">
        <button
          type="button"
          className="portrait-action-link"
          onClick={handleTriggerUpload}
        >
          <Camera size={14} aria-hidden="true" />
          <span>Change Photo</span>
        </button>

        {hasCustomPhoto && (
          <button
            type="button"
            className="portrait-action-link portrait-reset-link"
            onClick={handleResetPhoto}
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {statusMessage && (
        <p className="portrait-status" role="status" aria-live="polite">
          {statusMessage}
        </p>
      )}
    </div>
  );
}
