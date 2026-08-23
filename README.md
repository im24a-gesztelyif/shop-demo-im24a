# React Shop Demo

A small commerce-style learning project for practising React routing, reusable components, API requests, search, pagination, and responsive layouts.

[![CI](https://github.com/im24a-gesztelyif/react-shop-demo/actions/workflows/ci.yml/badge.svg)](https://github.com/im24a-gesztelyif/react-shop-demo/actions/workflows/ci.yml)

![React Shop product catalogue](docs/screenshots/catalogue.png)

## Implemented features

- Product catalogue loaded from the public DummyJSON API
- Search with page-aware API requests
- Previous and next page controls
- Reusable product cards and a product-detail route
- Shared header, footer, and layout components
- About and not-found routes
- Loading and request-failure fallbacks

## Technology

- React 19
- React Router
- Vite
- Tailwind CSS 4
- DummyJSON products API

## Architecture

React Router provides catalogue, detail, about, and fallback routes. Shared layout components wrap page-level views, while catalogue state and API requests stay within the relevant product components.

## Setup

```bash
npm install
npm run dev
```

## Configuration

No credentials are required. Product data is requested from the public DummyJSON demonstration API at runtime.

## Verification

```bash
npm run lint
npm run build
```

## Project context

This is a school learning project. It uses public demonstration data and does not implement checkout, payments, user accounts, or a production commerce backend.

## Limitations

Search and pagination depend on the availability and behavior of the external demonstration API. Cart, payment, account, and administration features are intentionally outside the project scope.

## Learning outcomes

The project strengthened my understanding of route-based React applications, reusable layouts, asynchronous request states, search, pagination, and responsive catalogue design.
