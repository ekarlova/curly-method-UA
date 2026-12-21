// lunr's default trimmer strips every non-Latin letter, which empties Cyrillic words.
lunr.trimmer = function (token) {
  return token.update(function (s) {
    return s.replace(/^[^\p{L}\p{N}]+/u, '').replace(/[^\p{L}\p{N}]+$/u, '');
  });
};
lunr.Pipeline.registerFunction(lunr.trimmer, 'trimmer');
