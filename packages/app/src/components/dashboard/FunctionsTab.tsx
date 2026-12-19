'use client';

import type { EdgeFunction } from '@open-base/sdk';
import { useCallback, useEffect, useState } from 'react';
import { getOpenBase } from '@/lib/open-base';
import { errorMessage } from '@/lib/api';
import { Empty, ErrorAlert, Field, JsonPreview, Panel } from './ui';

const STARTER = `function handler({ input, auth }) {
  return {
    message: 'hello from OpenBase',
    input,
    user: auth?.email ?? null,
  };
}`;

function parseJson(text: string): unknown {
  if (!text.trim()) return undefined;
  return JSON.parse(text) as unknown;
}

export default function FunctionsTab() {
  const [functions, setFunctions] = useState<EdgeFunction[]>([]);
  const [selected, setSelected] = useState('');
  const [name, setName] = useState('hello');
  const [code, setCode] = useState(STARTER);
  const [input, setInput] = useState('{"name":"OpenBase"}');
  const [result, setResult] = useState<unknown>();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      setFunctions(await getOpenBase().functions.list());
      setError('');
    } catch (e) {
      setError(errorMessage(e));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  function edit(fn: EdgeFunction) {
    setSelected(fn.name);
    setName(fn.name);
    setCode(fn.code);
    setResult(undefined);
    setError('');
  }

  async function save() {
    setBusy(true);
    setError('');
    try {
      const fn = await getOpenBase().functions.upsert(name.trim(), code);
      setSelected(fn.name);
      await load();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  async function invoke() {
    setBusy(true);
    setError('');
    try {
      setResult(
        await getOpenBase().functions.invoke(name.trim(), parseJson(input))
      );
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!selected) return;
    setError('');
    try {
      await getOpenBase().functions.remove(selected);
      setSelected('');
      setName('hello');
      setCode(STARTER);
      await load();
    } catch (e) {
      setError(errorMessage(e));
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <Panel title="Functions">
        <button
          className="btn btn-outline btn-sm"
          onClick={() => {
            setSelected('');
            setName('hello');
            setCode(STARTER);
          }}>
          New function
        </button>
        <div className="flex max-h-96 flex-col gap-1 overflow-y-auto">
          {functions.map((fn) => (
            <button
              key={fn.name}
              className={`btn btn-ghost justify-start font-mono ${selected === fn.name ? 'btn-active' : ''}`}
              onClick={() => edit(fn)}>
              {fn.name}
            </button>
          ))}
        </div>
        {functions.length === 0 && <Empty>No edge functions yet.</Empty>}
      </Panel>

      <div className="flex flex-col gap-4">
        <Panel
          title={selected ? `Edit ${selected}` : 'Create function'}
          actions={
            <div className="flex gap-2">
              {selected && (
                <button
                  className="btn btn-error btn-outline btn-sm"
                  onClick={() => void remove()}>
                  Delete
                </button>
              )}
              <button
                className="btn btn-primary btn-sm"
                disabled={busy || !name.trim()}
                onClick={() => void save()}>
                Save
              </button>
            </div>
          }>
          <Field label="Name">
            <input
              className="input input-sm border-base-300 font-mono"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="hello"
            />
          </Field>
          <Field label="JavaScript source">
            <textarea
              className="textarea border-base-300 h-80 font-mono text-xs"
              spellCheck={false}
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </Field>
          <p className="text-base-content/60 text-xs">
            Export behavior is PocketBase/Supabase-like: define{' '}
            <code>handler(event)</code> or <code>main(event)</code>. The event
            contains <code>input</code> and optional <code>auth</code>.
          </p>
        </Panel>

        <Panel
          title="Invoke"
          actions={
            <button
              className="btn btn-secondary btn-sm"
              disabled={busy || !name.trim()}
              onClick={() => void invoke()}>
              Run
            </button>
          }>
          <Field label="Input JSON">
            <textarea
              className="textarea border-base-300 h-24 font-mono text-xs"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </Field>
          {result !== undefined && <JsonPreview value={result} />}
        </Panel>
        <ErrorAlert error={error} />
      </div>
    </div>
  );
}
