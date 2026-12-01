import { useCallback, useEffect, useRef, useState } from "react";

interface NumericKeypadProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}

type KeyId = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "-" | "," | "del" | "clr" | "go";

/**
 * Pavé de saisie au style de l'appli « Calcul littéral » (outilotheque.fr) :
 * touches en relief, signe et virgule en violet, Effacer en rouge, grand bouton Valider.
 * Marche aussi au clavier de l'ordinateur : chiffres, « - », « , » ou « . »,
 * Retour arrière, Échap pour tout effacer, Entrée pour valider.
 */
export const NumericKeypad = ({ value, onChange, onSubmit, disabled }: NumericKeypadProps) => {
  const [pressed, setPressed] = useState<KeyId | null>(null);
  const pressTimer = useRef<number>();

  const canSubmit = value.trim() !== "" && value !== "-" && !value.endsWith(",");

  const press = useCallback(
    (key: KeyId) => {
      if (disabled) return;
      switch (key) {
        case "-":
          // Le signe moins change le signe du nombre, à tout moment
          onChange(value.startsWith("-") ? value.slice(1) : "-" + value);
          break;
        case ",":
          if (value.includes(",")) return;
          onChange(value === "" || value === "-" ? value + "0," : value + ",");
          break;
        case "del":
          onChange(value.slice(0, -1));
          break;
        case "clr":
          onChange("");
          break;
        case "go":
          if (canSubmit) onSubmit();
          break;
        default:
          if (value.replace(/[-,]/g, "").length >= 9) return;
          onChange(value + key);
      }
    },
    [value, onChange, onSubmit, disabled, canSubmit],
  );

  // Retour visuel quand on tape au clavier
  const flash = (key: KeyId) => {
    setPressed(key);
    window.clearTimeout(pressTimer.current);
    pressTimer.current = window.setTimeout(() => setPressed(null), 130);
  };

  useEffect(() => {
    if (disabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      let key: KeyId | null = null;
      if (/^[0-9]$/.test(e.key)) key = e.key as KeyId;
      else if (e.key === "-" || e.key === "−") key = "-";
      else if (e.key === "," || e.key === ".") key = ",";
      else if (e.key === "Backspace") key = "del";
      else if (e.key === "Escape" || e.key === "Delete") key = "clr";
      else if (e.key === "Enter") key = "go";
      if (!key) return;
      e.preventDefault();
      flash(key);
      press(key);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [press, disabled]);

  useEffect(() => () => window.clearTimeout(pressTimer.current), []);

  const renderKey = (id: KeyId, label: React.ReactNode, className = "", aria?: string) => (
    <button
      key={id}
      type="button"
      className={`kp-key ${className} ${pressed === id ? "is-pressed" : ""}`}
      onClick={() => press(id)}
      disabled={disabled || (id === "go" && !canSubmit)}
      aria-label={aria}
    >
      {label}
    </button>
  );

  return (
    <div className="kp">
      <div className="kp-answer font-dyslexic" aria-live="polite">
        {value ? (
          <span>{value.replace("-", "−")}</span>
        ) : (
          <span className="kp-placeholder">Ta réponse</span>
        )}
        {!disabled && <span className="kp-caret" aria-hidden="true" />}
      </div>

      <div className="kp-pad">
        {renderKey("7", "7")}
        {renderKey("8", "8")}
        {renderKey("9", "9")}
        {renderKey(
          "del",
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 5H8l-6 7 6 7h13a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1Z" />
            <path d="m11 9 6 6M17 9l-6 6" />
          </svg>,
          "kp-del",
          "Effacer le dernier chiffre",
        )}
        {renderKey("4", "4")}
        {renderKey("5", "5")}
        {renderKey("6", "6")}
        {renderKey("-", "−", "kp-op", "Changer le signe")}
        {renderKey("1", "1")}
        {renderKey("2", "2")}
        {renderKey("3", "3")}
        {renderKey(",", ",", "kp-op", "Virgule")}
        {renderKey("clr", "Effacer", "kp-clr")}
        {renderKey("0", "0")}
        {renderKey("go", "Valider", "kp-go")}
      </div>
    </div>
  );
};
