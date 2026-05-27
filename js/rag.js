/* ===========================================================================
   rag.js — a tiny, real retrieval engine that runs entirely in the browser.

   It demonstrates the *retrieval* half of RAG using classic information
   retrieval: tokenise → TF-IDF vectors → cosine similarity → rank.

   Real systems swap TF-IDF for neural embeddings, but the flow is identical:
   represent text as vectors, then find the nearest neighbours to a query.

   English is tokenised into words; Thai (which has no spaces) is tokenised
   into character bigrams, a simple dictionary-free technique that works well
   enough to make the bilingual demo behave sensibly.
   =========================================================================== */

const RAG = (() => {
  const STOPWORDS = new Set([
    "a", "an", "the", "and", "or", "but", "if", "of", "to", "in", "on", "for",
    "is", "are", "was", "were", "be", "been", "being", "it", "its", "this",
    "that", "these", "those", "with", "as", "at", "by", "from", "do", "does",
    "did", "can", "could", "will", "would", "should", "i", "you", "my", "me",
    "we", "our", "they", "them", "he", "she", "his", "her", "what", "which",
    "who", "how", "when", "where", "why", "about", "into", "than", "then",
    "so", "no", "not", "have", "has", "had", "get", "got"
  ]);

  const THAI = /[฀-๿]/;

  /** Very light singulariser so "costs"/"cost" and "plants"/"plant" match.
      Applied identically to documents and queries, so consistency matters
      more than linguistic correctness. */
  function singular(w) {
    if (w.length > 3 && w.endsWith("s") &&
        !w.endsWith("ss") && !w.endsWith("us") && !w.endsWith("is")) {
      return w.slice(0, -1);
    }
    return w;
  }

  /** Split text into comparable tokens (English words + Thai char bigrams). */
  function tokenize(text) {
    const tokens = [];
    const lower = String(text).toLowerCase();
    // Each match is either a Thai run or a latin/number run.
    const runs = lower.match(/[฀-๿]+|[a-z0-9]+/g) || [];
    for (const run of runs) {
      if (THAI.test(run)) {
        if (run.length === 1) {
          tokens.push(run);
        } else {
          for (let i = 0; i < run.length - 1; i++) tokens.push(run.slice(i, i + 2));
        }
      } else if (run.length >= 2 && !STOPWORDS.has(run)) {
        tokens.push(singular(run));
      }
    }
    return tokens;
  }

  function termFreq(tokens) {
    const tf = new Map();
    for (const t of tokens) tf.set(t, (tf.get(t) || 0) + 1);
    return tf;
  }

  /** Build a search index over an array of document strings. */
  function buildIndex(docs) {
    const docTokens = docs.map(tokenize);
    const df = new Map();
    for (const toks of docTokens) {
      for (const t of new Set(toks)) df.set(t, (df.get(t) || 0) + 1);
    }
    const N = docs.length;
    const idf = new Map();
    for (const [t, d] of df) idf.set(t, Math.log((N + 1) / (d + 1)) + 1); // smoothed
    const defaultIdf = Math.log((N + 1) / 1) + 1; // for unseen query terms
    const vectors = docTokens.map((toks) => makeVector(toks, idf, defaultIdf));
    return { idf, defaultIdf, vectors, docTokens, N };
  }

  /** Turn tokens into an L2-normalised TF-IDF vector (a Map term -> weight). */
  function makeVector(tokens, idf, defaultIdf) {
    const tf = termFreq(tokens);
    const vec = new Map();
    let norm = 0;
    for (const [t, c] of tf) {
      const weight = (idf.get(t) ?? defaultIdf) * (1 + Math.log(c));
      vec.set(t, weight);
      norm += weight * weight;
    }
    norm = Math.sqrt(norm) || 1;
    for (const [t, w] of vec) vec.set(t, w / norm);
    return vec;
  }

  /** Cosine similarity of two L2-normalised vectors = their dot product. */
  function cosine(a, b) {
    let dot = 0;
    const [small, large] = a.size < b.size ? [a, b] : [b, a];
    for (const [t, w] of small) {
      const o = large.get(t);
      if (o) dot += w * o;
    }
    return dot;
  }

  /** The terms that contributed most to a match (for the UI "why" chips). */
  function topTerms(queryVec, docVec, n = 4) {
    const contrib = [];
    for (const [t, w] of queryVec) {
      const o = docVec.get(t);
      if (o) contrib.push([t, w * o]);
    }
    contrib.sort((x, y) => y[1] - x[1]);
    return contrib.slice(0, n).map((x) => x[0]);
  }

  /** Rank every document against a query; returns sorted matches with scores. */
  function search(index, query) {
    const qVec = makeVector(tokenize(query), index.idf, index.defaultIdf);
    const results = index.vectors.map((dVec, i) => ({
      index: i,
      score: cosine(qVec, dVec),
      terms: topTerms(qVec, dVec)
    }));
    results.sort((a, b) => b.score - a.score);
    return results;
  }

  return { tokenize, buildIndex, search, cosine, makeVector };
})();
