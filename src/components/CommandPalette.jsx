import { useEffect, useRef, useState } from "react";
import useModalDialog from "../hooks/useModalDialog";

// `commands` is a list of { group, label, hint, keywords, run }
const CommandPalette = ({ commands, onClose }) => {
  const dialogRef = useModalDialog();
  const listRef = useRef(null);
  const chosenRef = useRef(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = commands.filter(({ group, label, keywords = "" }) => {
    const text = `${group} ${label} ${keywords}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  const groups = [...new Set(matches.map(({ group }) => group))];

  useEffect(() => {
    listRef.current.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [selected, query]);

  // Close first, so the page can scroll again and focus is back before it runs
  const choose = (command) => {
    chosenRef.current = command;
    dialogRef.current.close();
  };
  const handleClose = () => {
    onClose();
    if (chosenRef.current) setTimeout(chosenRef.current.run);
  };

  const handleKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step && matches.length) {
      e.preventDefault();
      setSelected((selected + step + matches.length) % matches.length);
    } else if (e.key === "Enter" && matches[selected]) {
      e.preventDefault();
      choose(matches[selected]);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="palette"
      aria-label="Command palette"
      onClose={handleClose}
      onClick={(e) => e.target === e.currentTarget && dialogRef.current.close()}
    >
      <input
        type="text"
        role="combobox"
        aria-expanded="true"
        aria-controls="palette-list"
        aria-activedescendant={matches.length ? `palette-${selected}` : undefined}
        aria-label="Search commands"
        placeholder="Search sections, projects and actions"
        autoComplete="off"
        spellCheck="false"
        autoFocus
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setSelected(0);
        }}
        onKeyDown={handleKeyDown}
      />
      <div ref={listRef} id="palette-list" role="listbox" aria-label="Commands">
        {groups.map((group) => (
          <div key={group} role="group" aria-label={group}>
            <p aria-hidden="true">{group}</p>
            {matches.map((command, index) =>
              command.group === group ? (
                <div
                  key={command.label}
                  id={`palette-${index}`}
                  role="option"
                  aria-selected={index === selected}
                  onPointerMove={() => index !== selected && setSelected(index)}
                  onClick={() => choose(command)}
                >
                  <span>{command.label}</span>
                  {command.hint && <span className="text-sm text-muted">{command.hint}</span>}
                </div>
              ) : null
            )}
          </div>
        ))}
        {!matches.length && <p className="px-3 py-6 text-center text-muted">No matches</p>}
      </div>
    </dialog>
  );
};

export default CommandPalette;
