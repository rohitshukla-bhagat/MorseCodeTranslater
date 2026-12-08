import { useMemo, useState } from 'react';
import { morseToText, textToMorse } from './morse.js';

export default function App() {
  const [mode, setMode] = useState('text');
  const [theme, setTheme] = useState('dark');
  const [input, setInput] = useState('');
  const [notice, setNotice] = useState('');

  const translation = useMemo(
    () => mode === 'text' ? textToMorse(input) : morseToText(input),
    [input, mode]
  );

  const output = translation.output;
  const hasInvalidInput = mode === 'text'
    ? translation.unsupportedCount > 0
    : translation.invalidCount > 0;

  async function copyOutput() {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setNotice('Output copied.');
    } catch {
      const temporaryInput = document.createElement('textarea');
      temporaryInput.value = output;
      temporaryInput.setAttribute('readonly', '');
      temporaryInput.style.position = 'fixed';
      temporaryInput.style.opacity = '0';
      document.body.appendChild(temporaryInput);
      temporaryInput.select();
      const copied = document.execCommand('copy');
      temporaryInput.remove();
      setNotice(copied ? 'Output copied.' : 'Could not copy output.');
    }
  }

  async function pasteInput() {
    try {
      const pastedText = await navigator.clipboard.readText();
      setInput(pastedText);
      setNotice('');
    } catch {
      setNotice('Clipboard access is unavailable. Paste directly into the input.');
    }
  }

  function changeMode(nextMode) {
    setMode(nextMode);
    setNotice('');
  }

  function clearInput() {
    setInput('');
    setNotice('');
  }

  const inputLabel = mode === 'text' ? 'Text input' : 'Morse code input';
  const outputLabel = mode === 'text' ? 'Morse code output' : 'Text output';

  return (
    <main className="app-shell" data-theme={theme}>
      <section className="translator" aria-labelledby="page-title">
        <header className="page-header">
          <h1 id="page-title">Morse Code Translator</h1>
          <button
            type="button"
            className="theme-button"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </header>

        <div className="mode-control" role="group" aria-label="Translation mode">
          <button
            type="button"
            className={mode === 'text' ? 'mode-button active' : 'mode-button'}
            aria-pressed={mode === 'text'}
            onClick={() => changeMode('text')}
          >
            Text to Morse
          </button>
          <button
            type="button"
            className={mode === 'morse' ? 'mode-button active' : 'mode-button'}
            aria-pressed={mode === 'morse'}
            onClick={() => changeMode('morse')}
          >
            Morse to Text
          </button>
        </div>

        <div className="fields">
          <label className="field">
            <span className="field-heading">Input</span>
            <textarea
              aria-label={inputLabel}
              placeholder={mode === 'text' ? 'Type or paste text…' : 'Enter Morse code…'}
              value={input}
              onChange={(event) => {
                setInput(event.target.value);
                setNotice('');
              }}
              spellCheck="false"
              autoCapitalize="off"
            />
          </label>

          <label className="field">
            <span className="field-heading">Translated Output</span>
            <textarea
              aria-label={outputLabel}
              className="output-area"
              placeholder="Translation appears here…"
              value={output}
              readOnly
              spellCheck="false"
            />
          </label>
        </div>

        <div className="feedback" aria-live="polite">
          <span>
            {hasInvalidInput
              ? mode === 'text'
                ? `${translation.unsupportedCount} unsupported character${translation.unsupportedCount === 1 ? '' : 's'} skipped.`
                : `${translation.invalidCount} unrecognized Morse sequence${translation.invalidCount === 1 ? '' : 's'} shown as �.`
              : notice}
          </span>
          {mode === 'text' && (
            <span className="separator-hint">Letters separated by spaces · words by /</span>
          )}
        </div>

        <div className="actions">
          <button type="button" className="action-button" onClick={copyOutput} disabled={!output}>
            Copy Output
          </button>
          <button type="button" className="action-button" onClick={pasteInput}>
            Paste Input
          </button>
          <button type="button" className="action-button clear-button" onClick={clearInput} disabled={!input}>
            Clear
          </button>
        </div>
      </section>
    </main>
  );
}
