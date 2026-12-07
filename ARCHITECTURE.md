# KINEX.js ~ Source Architecture

## 1. Overview

KINEX.js is developed as a modular JavaScript library. Source modules are maintained separately during development and assembled into the intended distribution format when required.

## 2. Source Modules

| File | Responsibility |
|---|---|
| `kinex.js` | A single source file for all components until the jsdelivr holds it without and lagging |
| `kinex-motion.js` | Animations, transitions, and motion effects |
| `kinex-components.js` | Reusable UI components |
| `kinex-text.js` | Text animations and typography effects |
| `kinex-interactions.js` | Interactive behaviors and event-based utilities |
| `kinex-utils.js` | Shared helper functions and utilities |

These are planned module responsibilities. Update this table whenever the actual source structure changes.

## 3. Component Structure

Each component should ideally include:

- A clear public API
- Customizable options
- Initialization and execution logic
- Error handling where necessary
- Cleanup behavior when it creates persistent effects or listeners
- Usage documentation
- Test coverage where practical

## 4. Shared Code

Common logic should be placed in appropriate shared utilities rather than duplicated across components.

## 5. Distribution

The internal modular source should remain maintainable while the consumer-facing library should be easy to integrate.

The final distribution format and build process must be documented once finalized.

## 6. Compatibility

- Avoid unnecessary framework dependencies.
- Follow supported browser standards.
- Keep component behavior consistent.
- Document browser limitations when applicable.

## 7. Architecture Changes

Major changes to module structure, public APIs, dependencies, or distribution strategy should be recorded in DECISIONS.md.
