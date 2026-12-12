# v2.6.0 test report

- `node --check app.js`: passed.
- `node --check server.js`: passed.
- Grammar data parsed successfully.
- All grammar lessons contain required exercise fields and valid answer indices.
- Contraction matrix checked for `de + o = do`, `em + o = no`, `a + o = ao`, `por + o = pelo`, `por + a = pela`, and `em + um = num`.
- Four regular tense patterns checked; each has three verb groups and six person forms.
- European/Brazilian spelling distinction for first-person plural pretérito perfeito of -AR verbs represented in the grammar data.
- Full browser/device visual test not performed.
- ZIP integrity to be checked during packaging.
