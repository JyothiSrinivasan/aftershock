import React, { useEffect, useRef, useState } from 'react';

const questions = {
  Cybersecurity: 'Which applications and services could be exposed and why?',
  Finance: 'Compare the four estimated costs and separate transaction value.',
  Trust: 'What is verified, assumed or missing, including policy evidence?',
  Recovery: 'Why is standby blocked and what should a human verify?',
};

export function Investigator({ issueKey, lens, entity, response }) {
  const [status, setStatus] = useState('idle');
  const pending = useRef(null);
  useEffect(() => () => {
    clearTimeout(pending.current);
    pending.current = null;
  }, []);

  async function open() {
    if (pending.current !== null) return;
    // One budget for import, availability and opening. A changed selection
    // remounts this component. Bridge cannot cancel a sidebar already launched.
    const timer = setTimeout(() => {
      pending.current = null;
      setStatus('offline');
    }, 8000);
    pending.current = timer;
    setStatus('opening');
    try {
      const { rovo } = await import('@forge/bridge');
      if (pending.current !== timer) return;
      if (!await rovo.isEnabled()) throw new Error();
      if (pending.current !== timer) return;
      const hints = [entity, response].filter(Boolean).join(' / ');
      await rovo.open({
        type: 'forge', agentName: 'AFTER SHOCK Investigator', agentKey: 'aftershock-investigator',
        prompt: issueKey + ' — ' + questions[lens] + (hints ? ' Unverified selection hints: ' + hints : ''),
      });
      if (pending.current === timer) setStatus('idle');
    } catch {
      if (pending.current === timer) setStatus('offline');
    } finally {
      clearTimeout(timer);
      if (pending.current === timer) pending.current = null;
    }
  }
  return <div className="scenario-controls">
    <button type="button" className="primary-button" disabled={status === 'opening'} onClick={open}>
      Ask Rovo about {lens}
    </button>
    {status === 'offline' && <p role="status">Rovo unavailable. Continue with the investigation below.</p>}
  </div>;
}
