const { test } = require('node:test');
const assert = require('node:assert/strict');
const { describeFetchError, fetchPage, syncFromAtc } = require('../scripts/atc-score.cjs');

const URL = 'https://www.atc-tafelvoetbal.be/clubs/186';

function networkError(code) {
  const cause = Object.assign(new Error(`socket ${code}`), { code });
  return new TypeError('fetch failed', { cause });
}

function recorder() {
  const waits = [];
  const logs = [];
  return { waits, logs, retry: { wait: async (ms) => { waits.push(ms); }, log: (line) => logs.push(line) } };
}

test('probeert opnieuw na een netwerkhapering en geeft dan de pagina terug', async () => {
  const { waits, logs, retry } = recorder();
  let calls = 0;
  const html = await fetchPage(URL, async () => {
    calls += 1;
    if (calls === 1) throw networkError('ECONNRESET');
    return { ok: true, status: 200, text: async () => '<html>ok</html>' };
  }, retry);
  assert.equal(html, '<html>ok</html>');
  assert.equal(calls, 2);
  assert.deepEqual(waits, [5000]);
  assert.match(logs[0], /poging 1 van 4 mislukt \(verbinding verbroken, ECONNRESET\); opnieuw over 5 s/);
  assert.match(logs[1], /gelukt bij poging 2/);
});

test('probeert opnieuw bij een tijdelijke serverfout (503)', async () => {
  const { waits, retry } = recorder();
  const statuses = [503, 429, 200];
  const html = await fetchPage(URL, async () => {
    const status = statuses.shift();
    return { ok: status === 200, status, text: async () => 'pagina' };
  }, retry);
  assert.equal(html, 'pagina');
  assert.deepEqual(waits, [5000, 20000]);
});

test('herhaalt een 404 niet: dat lost opnieuw proberen niet op', async () => {
  const { waits, retry } = recorder();
  let calls = 0;
  await assert.rejects(
    fetchPage(URL, async () => {
      calls += 1;
      return { ok: false, status: 404, text: async () => '' };
    }, retry),
    /ATC gaf 404 voor https:\/\/www\.atc-tafelvoetbal\.be\/clubs\/186/
  );
  assert.equal(calls, 1);
  assert.deepEqual(waits, []);
});

test('geeft na 4 pogingen op met de reden in de foutmelding', async () => {
  const { waits, retry } = recorder();
  let calls = 0;
  await assert.rejects(
    fetchPage(URL, async () => {
      calls += 1;
      throw networkError('ENOTFOUND');
    }, retry),
    /Geen antwoord van ATC voor .*clubs\/186 na 4 pogingen: adres niet gevonden \(DNS\), ENOTFOUND/
  );
  assert.equal(calls, 4);
  assert.deepEqual(waits, [5000, 20000, 60000]);
});

test('een pagina die halverwege afbreekt, telt als mislukte poging', async () => {
  const { retry } = recorder();
  let calls = 0;
  const html = await fetchPage(URL, async () => {
    calls += 1;
    return {
      ok: true,
      status: 200,
      text: async () => {
        if (calls === 1) throw networkError('UND_ERR_SOCKET');
        return 'volledig';
      }
    };
  }, retry);
  assert.equal(html, 'volledig');
  assert.equal(calls, 2);
});

test('elke aanvraag krijgt een time-out mee', async () => {
  let signal;
  await fetchPage(URL, async (_url, options) => {
    signal = options.signal;
    return { ok: true, status: 200, text: async () => '' };
  }, recorder().retry);
  assert.ok(signal instanceof AbortSignal);
});

test('beschrijft time-outs en onbekende fouten leesbaar', () => {
  assert.equal(describeFetchError(Object.assign(new Error('The operation was aborted due to timeout'), { name: 'TimeoutError' })), 'te traag (time-out), TimeoutError');
  assert.equal(describeFetchError(networkError('UND_ERR_CONNECT_TIMEOUT')), 'te traag (time-out), UND_ERR_CONNECT_TIMEOUT');
  assert.equal(describeFetchError(networkError('CERT_HAS_EXPIRED')), 'beveiligde verbinding mislukt, CERT_HAS_EXPIRED');
  assert.equal(describeFetchError(new Error('iets vreemds')), 'Error, iets vreemds');
});

test('syncFromAtc overleeft een hapering midden in de wedstrijdbladen', async () => {
  const { waits, retry } = recorder();
  const failedOnce = new Set();
  const { data } = await syncFromAtc({ fixtures: [], players: [], other: [] }, {
    today: '2026-09-12',
    delayMs: 0,
    retry,
    fetchImpl: async (url) => {
      if (!failedOnce.has(url)) {
        failedOnce.add(url);
        throw networkError('ECONNRESET');
      }
      return { ok: true, status: 200, text: async () => '' };
    }
  });
  assert.ok(data);
  assert.equal(waits.length, failedOnce.size);
  assert.ok(failedOnce.has(URL));
});
