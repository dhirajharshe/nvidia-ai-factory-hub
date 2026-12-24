import React, { useState } from 'react';
import { Terminal } from 'lucide-react';
import { cliCommands } from '../data/cliCommands.js';

export default function CliSimulator() {
  const [activeCmd, setActiveCmd] = useState(cliCommands[0]);
  const [history, setHistory] = useState(
    `root@dgx-node01:~# ${cliCommands[0].cmd}\n${cliCommands[0].output}\n`
  );
  const [input, setInput] = useState('');

  const executeCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    if (trimmed === 'clear') {
      setHistory('');
      return;
    }

    if (trimmed === 'help') {
      const helpList = cliCommands
        .map((c) => `  • ${c.cmd.padEnd(36)} (${c.track}: ${c.desc})`)
        .join('\n');
      setHistory(
        `Available simulated AI Factory commands:\n${helpList}\n  • clear                                (Clear terminal)\n`
      );
      return;
    }

    const match = cliCommands.find(
      (c) =>
        c.cmd.toLowerCase() === trimmed.toLowerCase() ||
        c.cmd.toLowerCase().startsWith(trimmed.toLowerCase())
    );

    if (match) {
      setActiveCmd(match);
      setHistory(`root@dgx-node01:~# ${match.cmd}\n${match.output}\n`);
    } else {
      setHistory(
        (prev) =>
          `${prev}\nroot@dgx-node01:~# ${trimmed}\nbash: ${trimmed}: preset not found. Type 'help' to list supported diagnostic CLIs.\n`
      );
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-4 space-y-2">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
          Quick-Run Diagnostic Presets
        </div>
        {cliCommands.map((item) => {
          const isSelected = activeCmd?.cmd === item.cmd;
          return (
            <button
              key={item.cmd}
              onClick={() => executeCommand(item.cmd)}
              className={`w-full text-left p-3 rounded-lg border transition cursor-pointer ${
                isSelected
                  ? 'bg-[#76B900]/10 border-[#76B900]'
                  : 'bg-[#131c2b] border-slate-800 hover:border-slate-600'
              }`}
            >
              <code className="block text-xs text-lime-300 font-semibold mb-0.5">$ {item.cmd}</code>
              <span className="text-xs text-slate-400">
                {item.track} • {item.desc}
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-8 flex flex-col gap-3">
        <div className="bg-[#05080c] border border-slate-800 rounded-xl overflow-hidden flex flex-col min-h-[460px]">
          <div className="bg-[#101724] px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="ml-2">root@dgx-h100-node01:~</span>
            </div>
            <span className="inline-flex items-center gap-1 text-[#76B900]">
              <Terminal className="w-3.5 h-3.5" />
              ONLINE
            </span>
          </div>

          <pre className="p-4 text-xs text-slate-200 leading-relaxed whitespace-pre-wrap flex-1 overflow-y-auto max-h-[410px]">
            {history}
          </pre>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-800 px-4 py-2.5 bg-[#090d14] font-mono text-xs"
          >
            <span className="text-[#76B900] font-bold shrink-0">root@dgx-node01:~#</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a command (e.g., nvidia-smi topo -m, ibstat, help, clear)..."
              className="flex-1 bg-transparent outline-none text-slate-100"
            />
            <button
              type="submit"
              className="px-3 py-1 rounded bg-[#76B900] text-slate-950 font-bold cursor-pointer"
            >
              Run
            </button>
          </form>
        </div>

        {activeCmd && (
          <div className="bg-[#76B900]/10 border border-[#76B900]/40 rounded-xl p-4 text-xs sm:text-sm text-slate-200">
            <strong className="text-lime-300">Exam &amp; Production Insight: </strong>
            {activeCmd.insight}
          </div>
        )}
      </div>
    </div>
  );
}
