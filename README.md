# JavaScript Data Structures

A reusable JavaScript library with three data structures: Stack, Queue and Linked List.

## Features
- Stack (Last In, First Out)
- Queue (First In, First Out)
- Singly Linked List
- No external dependencies

## Installation
```
npm install github:bisrat-mengesha/javascript-data-structures
```

## Import
Your project needs `"type": "module"` in its package.json.

```js
import { Stack, Queue, LinkedList } from 'javascript-data-structures';
```

## Usage

### Stack
```js
const stack = new Stack();
stack.push(10);
stack.push(20);
stack.pop(); // 20
```

### Queue
```js
const queue = new Queue();
queue.enqueue('A');
queue.enqueue('B');
queue.dequeue(); // 'A'
```

### Linked List
```js
const list = new LinkedList();
list.append(20);
list.prepend(10);
list.toArray(); // [10, 20]
```

## Methods

### Stack
- `push(value)`: add to the top
- `pop()`: remove and return the top
- `peek()`: return the top
- `isEmpty()`, `size()`, `clear()`

### Queue
- `enqueue(value)`: add to the end
- `dequeue()`: remove and return the first
- `front()`: return the first
- `rear()`: return the last
- `isEmpty()`, `size()`, `clear()`

### Linked List
- `append(value)`: add to the end
- `prepend(value)`: add to the beginning
- `insertAt(index, value)`: insert at a position
- `remove(value)`: remove the first match
- `removeAt(index)`: remove at a position
- `find(value)`: return the position, or -1
- `get(index)`: return the value at a position
- `toArray()`: return an array
- `isEmpty()`, `size()`, `clear()`

## Run the examples
```
npm start
```

## Authors
Bisrat Mengesha and Elbethel Mulugeta

## License
MIT