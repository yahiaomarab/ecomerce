# E-Commerce — Angular Storefront

![Angular](https://img.shields.io/badge/Angular-DD0031?style=flat-square&logo=angular&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)

An Angular e-commerce front end with authentication, product catalogue and cart modules, backed by the FakeStore API.

## Features

- Feature modules: `auth/`, `products/`, `carts/`, `shared/`
- Routing with Angular Router, forms with Angular Forms
- Bootstrap + Font Awesome UI

## Tech Stack

- Angular 16 · TypeScript · RxJS
- Bootstrap · Font Awesome

## Getting Started

```bash
npm install
npm start        # ng serve → http://localhost:4200
npm run build
```

## Status

Learning project (2025). Data comes from the public FakeStore API (`src/environment/environment.ts`); auth/cart calls depend on that API. Verified run (2026-12-31): after fixing a circular module import (`SharedModule` <-> `AuthModule`, which made `ng build` fail with a stack overflow) and missing Forms/ReactiveForms module imports, `ng build` succeeds and the login + products pages were run and screenshotted locally with live FakeStore data. Note: Angular 16 — use Node 18 for the smoothest install/build.
---

**Author:** [Yahia Omar](https://github.com/yahiaomarab) — Flutter & Applied AI Engineer · [LinkedIn](https://www.linkedin.com/in/yahia-omar-019b70238/)
