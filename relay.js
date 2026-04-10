// api/relay.js
// Aggiungere questo file in: /api/relay.js nel progetto Vercel
// Poi chiamarlo come: https://tuo-sito.vercel.app/api/relay?action=list
// oppure: https://tuo-sito.vercel.app/api/relay?action=read&fileId=XXX

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxlXijR3B5JCij90QAVskwZfD2il8fuBQhgiTxbyRZC_PCKvjcJPkOEfxkPoOdw4TZb/exec";

export default async function handler(req, res) {
  // Permetti richieste da Claude e dal browser
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    if (req.method === "GET") {
      // Passa tutti i parametri query allo script Google
      const params = new URLSearchParams(req.query).toString();
      const url = params ? `${APPS_SCRIPT_URL}?${params}` : APPS_SCRIPT_URL;

      const response = await fetch(url, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        redirect: "follow"
      });

      const data = await response.json();
      return res.status(200).json(data);
    }

    if (req.method === "POST") {
      const response = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body),
        redirect: "follow"
      });

      const data = await response.json();
      return res.status(200).json(data);
    }

    return res.status(405).json({ error: "Metodo non consentito" });

  } catch (err) {
    return res.status(500).json({ error: "Errore relay: " + err.message });
  }
}
