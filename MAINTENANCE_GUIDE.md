# Maintenance guide

| File | Responsibility |
| --- | --- |
| src/main.jsx | Member layout, pages, admin preview |
| src/style.css | Theme, layout and responsive styling |
| src/model.js | IMPORTANT: demo task rules, OG badge conversion, state |
| tests/model.test.js | State and conversion boundary tests |
| firebase.json | Static hosting configuration |
| firestore.rules | Closed-by-default Firestore rules; no live data |
| .github/workflows/ci.yml | Automated build and test checks |

Run tests before changing the model. Keep future production services separate from UI and avoid provider-specific logic in React. Do not publish real financial promises or credentials.
