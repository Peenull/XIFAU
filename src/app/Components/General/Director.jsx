"use client";
import { createContext, useState, useRef } from "react";
import Notification from "../Notification/Notification";
import Prompt from "./Prompt";

export const States = createContext();
export default function Director({ children }) {
  let [message, setMessage] = useState("");
  let [messageGood, setMessageGood] = useState(true);

  // Prompt state
  const [promptOpen, setPromptOpen] = useState(false);
  const [promptOptions, setPromptOptions] = useState({});
  const promptResolver = useRef(null);

  const notify = (message, good = true, duration) => {
    setMessage(message);
    setMessageGood(good);
    setTimeout(() => {
      setMessage("");
    }, duration);
  };

  // prompt function returns a Promise that resolves with user action/value
  const prompt = (options) => {
    setPromptOptions(options || {});
    setPromptOpen(true);
    return new Promise((resolve) => {
      promptResolver.current = resolve;
    });
  };

  // Handlers for Prompt
  const handlePromptClose = () => {
    setPromptOpen(false);
    if (promptResolver.current) {
      promptResolver.current(null);
      promptResolver.current = null;
    }
  };
  const handlePromptConfirm = (value) => {
    setPromptOpen(false);
    if (promptResolver.current) {
      promptResolver.current(value === undefined ? true : value);
      promptResolver.current = null;
    }
  };
  const handlePromptCancel = () => {
    setPromptOpen(false);
    if (promptResolver.current) {
      promptResolver.current(false);
      promptResolver.current = null;
    }
  };

  return (
    <States.Provider value={{ notify, prompt }}>
      <div>
        {message.length > 0 && (
          <Notification message={message} messageGood={messageGood} />
        )}

        <Prompt
          open={promptOpen}
          onClose={handlePromptClose}
          onConfirm={handlePromptConfirm}
          onCancel={handlePromptCancel}
          {...promptOptions}
        />
        {children}
      </div>
    </States.Provider>
  );
}
