import { useEffect, useState } from "react";
import Icon from "./Icon";
import copyText from "../lib/copyText";
import { profile } from "../constants";

const labels = { idle: "Copy Email", copied: "Copied!", failed: "Couldn’t copy" };

const CopyEmailButton = () => {
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const handleClick = async () =>
    setStatus((await copyText(profile.email)) ? "copied" : "failed");

  return (
    <button type="button" className="btn btn-secondary min-w-36" onClick={handleClick}>
      <Icon name={status === "copied" ? "check" : "copy"} className="size-4" />
      <span aria-live="polite">{labels[status]}</span>
    </button>
  );
};

export default CopyEmailButton;
