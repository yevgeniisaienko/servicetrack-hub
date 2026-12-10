# Project Portfolio: ServiceTrack

## Команда
| Учасник | Роль |
|---|---|
| Саєнко Євгеній (КМС-2405) | Бізнес-аналітик / Розробник |
| доцент Тетяна Миронюк | Викладач-консультант |

## Репозиторій
- GitHub: https://github.com/yevgeniisaienko/servicetrack-hub
- GitHub Project: https://github.com/users/yevgeniisaienko/projects/2
- CI Status: [https://github.com/yevgeniisaienko/servicetrack-hub/actions/workflows/ci.yml/badge.svg]

## Артефакти за лабораторними роботами
| ЛР | Тема | Документи та артефакти | Посилання |
|---|---|---|---|
| ЛР1 | Ідея та середовище | Бріф, Бачення, Специфікація v0.1, Склад команди | [docs/](docs/) |
| ЛР2 | Вимоги (SRS) | `SRS.docx`, User Stories, GitHub Issues | [Issues](https://github.com/yevgeniisaienko/servicetrack-hub/issues) |
| ЛР3 | Планування (Agile) | `project_plan.docx`, Gantt-діаграма, Kanban | [Projects](https://github.com/users/yevgeniisaienko/projects/2) |
| ЛР4 | BPMN 2.0 | `service_order_process.drawio`, `.png` | [docs/diagrams/](docs/diagrams/) |
| ЛР5 | Архітектура (UML) | `use_case`, `class`, `sequence_repair_order` | [docs/diagrams/](docs/diagrams/) |
| ЛР6 | Розробка (Git) | Feature branch, PR #9, Conventional Commits | [Pulls](https://github.com/yevgeniisaienko/servicetrack-hub/pulls) |
| ЛР7 | Метрики та рефакторинг | Рефакторинг SOLID/DIP, PR #10 | [Pulls](https://github.com/yevgeniisaienko/servicetrack-hub/pulls) |
| ЛР8 | Тестування | `test_plan.docx`, 11 unit-тестів Jest (97% lines) | [tests/](tests/) |
| ЛР9 | CI/CD | GitHub Actions workflow, CI badge, Portfolio | [.github/workflows/](.github/workflows/) |

## Ключові рішення проєкту
- Обрано стек Node.js + Jest із модульною структурою (`constants`, `models`, `utils`, `services`, `controllers`).
- Застосовано принципи SOLID (SRP, DIP через ін’єкцію залежностей у контролер) та прибрано магічні числа.
- Налаштовано автоматизований CI-конвеєр у GitHub Actions для кожного `push` і `pull_request`.

## Використання ШІ у проєкті
- ЛР1–ЛР3: формування бріфу, специфікації SRS (ISO/IEC/IEEE 29148) та Agile-плану з діаграмою Ганта.
- ЛР4–ЛР5: проєктування BPMN 2.0 процесу та генерація PlantUML-діаграм.
- ЛР6–ЛР7: реалізація `US-001`, автоматизований Code Review та рефакторинг за метриками якості.
- ЛР8–ЛР9: генерація edge-case unit-тестів Jest, конфігурація GitHub Actions і підготовка портфоліо.