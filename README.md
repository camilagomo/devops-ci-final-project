# DevOps CI Final Project

End-to-end test suite built with Playwright (Page Object Model) as a final project for a DevOps course, exploring different CI pipeline strategies on GitHub Actions.

[![E2E Tests](https://github.com/camilagomo/devops-ci-final-project/actions/workflows/e2e-tests.yml/badge.svg)](https://github.com/camilagomo/devops-ci-final-project/actions)

---

## Pipelines

| Pipeline | Trigger | Reports |
|---|---|---|
| `e2e-tests.yml` | Every push to any branch | Allure report, Playwright HTML, JUnit (inline check), traces & screenshots |
| `e2e-manual.yml` | Manual — choose branch and browser | Playwright HTML, JUnit (inline check), traces & screenshots |
| `e2e-scheduled.yml` | Every 6 hours (BRT: 00h, 06h, 12h, 18h) | Playwright HTML, JUnit (inline check), traces & screenshots |

All reports are uploaded as **artifacts** in the Actions run and kept for 7 days (14 days for scheduled runs). The Allure report is exclusive to the push pipeline and provides dashboards, failure categories, and test timelines.

---

## Getting Started

```bash
git clone https://github.com/camilagomo/devops-ci-final-project.git
cd devops-ci-final-project
npm install
npx playwright install --with-deps chromium
npx playwright test
```

---

## Contributing

1. Fork the repository
2. Create a branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m 'feat: description'`
4. Push and open a Pull Request
