# Project Management Tool (OOP + SOLID + Design Patterns)

This is a compact, runnable reference implementation that demonstrates:
- **OOP** (entities, composition, encapsulation, polymorphism)
- **SOLID** (SRP, OCP, DIP via interfaces + dependency injection)
- **Patterns**: Singleton, State, Factory, Strategy, Command

## Run
```bash
npm install
npm run dev
```

Server runs on `http://localhost:3000`.

## Quick test (curl)
> Use `x-user-id` header with seeded users: `u-admin`, `u-pm`, `u-tm1`, `u-tm2`.

Create a project:
```bash
curl -X POST http://localhost:3000/projects -H "Content-Type: application/json" -H "x-user-id: u-pm"   -d '{"name":"Alpha","description":"Demo"}'
```

Create a task:
```bash
curl -X POST http://localhost:3000/projects/<projectId>/tasks -H "Content-Type: application/json" -H "x-user-id: u-pm"   -d '{"title":"Design DB","description":"ERD + tables","priority":"HIGH"}'
```

Assign task (manual strategy):
```bash
curl -X POST http://localhost:3000/tasks/<taskId>/assign -H "Content-Type: application/json" -H "x-user-id: u-pm"   -d '{"assigneeId":"u-tm1","strategy":"MANUAL"}'
```

Change status (State pattern transitions):
```bash
curl -X POST http://localhost:3000/tasks/<taskId>/status -H "Content-Type: application/json" -H "x-user-id: u-tm1"   -d '{"to":"IN_PROGRESS"}'
```
