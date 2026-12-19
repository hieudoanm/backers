'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  apiDelete,
  apiGet,
  apiPost,
  apiPut,
  encodeSegment,
  errorMessage,
} from '@/lib/api';
import type { TransferSummary } from '@/lib/admin-types';
import { Empty, ErrorAlert, Field, JsonPreview, Panel } from './ui';

const DBML_EXAMPLE = `Table users {
  id integer [pk]
  email varchar [unique]
  created_at timestamp
}

Table posts {
  id integer [pk]
  user_id integer [ref: > users.id]
  title varchar
}`;

export default function SettingsTab() {
  const [settings, setSettings] = useState<Record<string, unknown>>({});
  const [key, setKey] = useState('');
  const [value, setValue] = useState('');
  const [exportData, setExportData] = useState<unknown>();
  const [importJson, setImportJson] = useState('');
  const [summary, setSummary] = useState<TransferSummary | null>(null);
  const [backupPath, setBackupPath] = useState('');
  const [dbml, setDbml] = useState(DBML_EXAMPLE);
  const [diagram, setDiagram] = useState<unknown>();
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setSettings(await apiGet<Record<string, unknown>>('/api/settings'));
      setError('');
    } catch (e) {
      setError(errorMessage(e));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function saveSetting() {
    try {
      await apiPut('/api/settings', { [key]: value });
      setKey('');
      setValue('');
      await load();
    } catch (e) {
      setError(errorMessage(e));
    }
  }

  async function deleteSetting(name: string) {
    try {
      await apiDelete(`/api/settings/${encodeSegment(name)}`);
      await load();
    } catch (e) {
      setError(errorMessage(e));
    }
  }

  async function runBackup() {
    try {
      const res = await apiPost<{ path: string }>('/api/backup/run', {});
      setBackupPath(res.path);
    } catch (e) {
      setError(errorMessage(e));
    }
  }

  async function exportAll() {
    try {
      const data = await apiGet('/api/export');
      setExportData(data);
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `open-base-export-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      setError(errorMessage(e));
    }
  }

  async function importAll(skipExisting: boolean) {
    try {
      const parsed = JSON.parse(importJson) as unknown;
      const res = await apiPost<TransferSummary>(
        `/api/import?skip_existing=${skipExisting}`,
        parsed
      );
      setSummary(res);
    } catch (e) {
      setError(errorMessage(e));
    }
  }

  async function convertDbml() {
    try {
      setDiagram(
        await apiPost('/api/dbml/convert', {
          dbml,
          formats: ['sql', 'mermaid'],
        })
      );
    } catch (e) {
      setError(errorMessage(e));
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Server settings">
          <div className="grid gap-2 md:grid-cols-[220px_1fr_auto]">
            <input
              className="input input-sm border-base-300 font-mono"
              placeholder="key"
              value={key}
              onChange={(e) => setKey(e.target.value)}
            />
            <input
              className="input input-sm border-base-300 font-mono"
              placeholder="value"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <button
              className="btn btn-primary btn-sm"
              disabled={!key}
              onClick={() => void saveSetting()}>
              Set
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Key</th>
                  <th>Value</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {Object.entries(settings).map(([name, val]) => (
                  <tr key={name}>
                    <td className="font-mono text-xs">{name}</td>
                    <td className="max-w-md truncate font-mono text-xs">
                      {String(val)}
                    </td>
                    <td className="flex gap-1">
                      <button
                        className="btn btn-ghost btn-xs"
                        onClick={() => {
                          setKey(name);
                          setValue(String(val));
                        }}>
                        edit
                      </button>
                      <button
                        className="btn btn-ghost btn-xs text-error"
                        onClick={() => void deleteSetting(name)}>
                        del
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {Object.keys(settings).length === 0 && (
              <Empty>No settings configured.</Empty>
            )}
          </div>
          <p className="text-base-content/60 text-xs">
            Useful keys include <code>app_url</code>, <code>smtp_host</code>,{' '}
            <code>smtp_port</code>, <code>smtp_user</code>,{' '}
            <code>smtp_pass</code>, <code>backup_schedule</code>,{' '}
            <code>backup_dir</code>, <code>backup_keep</code>, and OAuth
            provider settings.
          </p>
        </Panel>

        <Panel
          title="Backups"
          actions={
            <button
              className="btn btn-primary btn-sm"
              onClick={() => void runBackup()}>
              Run backup
            </button>
          }>
          <p className="text-base-content/70 text-sm">
            SQLite snapshots use <code>VACUUM INTO</code>. Configure automatic
            backups with the <code>backup_schedule</code> cron setting.
          </p>
          {backupPath && (
            <div className="alert alert-success py-2 text-sm">
              Snapshot written to <code>{backupPath}</code>
            </div>
          )}
          <div className="mockup-code text-xs">
            <pre data-prefix="$">
              <code>
                {
                  'curl -H "Authorization: Bearer $TOKEN" http://localhost:8090/api/backup -o backup.db'
                }
              </code>
            </pre>
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel
          title="Export / import"
          actions={
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => void exportAll()}>
              Export JSON
            </button>
          }>
          <Field label="Import payload JSON">
            <textarea
              className="textarea border-base-300 h-48 font-mono text-xs"
              value={importJson}
              onChange={(e) => setImportJson(e.target.value)}
              placeholder='{"collections":[],"records":{},"buckets":[],"files":[]}'
            />
          </Field>
          <div className="flex gap-2">
            <button
              className="btn btn-primary btn-sm"
              disabled={!importJson.trim()}
              onClick={() => void importAll(false)}>
              Import
            </button>
            <button
              className="btn btn-outline btn-sm"
              disabled={!importJson.trim()}
              onClick={() => void importAll(true)}>
              Import, skip existing
            </button>
          </div>
          {summary && <JsonPreview value={summary} />}
          {exportData !== undefined && (
            <details className="mt-2">
              <summary className="cursor-pointer text-sm">
                Last export preview
              </summary>
              <JsonPreview value={exportData} />
            </details>
          )}
        </Panel>

        <Panel
          title="DBML schema studio"
          actions={
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => void convertDbml()}>
              Convert
            </button>
          }>
          <textarea
            className="textarea border-base-300 h-48 font-mono text-xs"
            value={dbml}
            onChange={(e) => setDbml(e.target.value)}
            spellCheck={false}
          />
          {diagram !== undefined && <JsonPreview value={diagram} />}
        </Panel>
      </div>
      <ErrorAlert error={error} />
    </div>
  );
}
