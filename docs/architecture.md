# Architecture

## Overview
A modular JavaScript library with three independent data structures.
Each one is a class in its own folder.

## Folders and files
- `src/stack/Stack.js`: the Stack class
- `src/queue/Queue.js`: the Queue class
- `src/linked-list/Node.js`: one node of the linked list
- `src/linked-list/LinkedList.js`: the linked list operations
- `src/index.js`: exports all three classes
- `examples/usage.js`: shows all operations
- `docs/architecture.md`: this document
- `package.json`: package information and entry point
- `README.md`: how to install and use the library
- `LICENSE`: MIT license

## How they are implemented
- **Stack**: uses a private array. The end of the array is the top.
- **Queue**: uses a private array. Items are added at the end
  and removed from the start.
- **Linked List**: uses Node objects. Each node has `data` and `next`.
  The list keeps the first node (`head`) and the size.

## Public interface
`package.json` sets `main` to `src/index.js`. This file exports
Stack, Queue and LinkedList. Node is internal and is not exported.

## Design decisions
- Private fields (`#`) protect the internal data.
- ES modules (`import` / `export`).
- A separate Node class, so each class has one job.
- No external dependencies.
- `#getNode` avoids repeating the code that walks the list.
- Arrays keep Stack and Queue simple. `shift()` in Queue moves the
  other items, so it is slower for very large queues.