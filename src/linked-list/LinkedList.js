import { Node } from './Node.js';

export class LinkedList {
  #head;
  #size;

  constructor() {
    this.#head = null;
    this.#size = 0;
  }

  append(value) {
    const node = new Node(value);
    if (this.#head === null) {
      this.#head = node;
    } else {
      let current = this.#head;
      while (current.next !== null) {
        current = current.next;
      }
      current.next = node;
    }
    this.#size++;
  }

  prepend(value) {
    const node = new Node(value);
    node.next = this.#head;
    this.#head = node;
    this.#size++;
  }

  toArray() {
    const result = [];
    let current = this.#head;
    while (current !== null) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }

  size() {
    return this.#size;
  }

  isEmpty() {
    return this.#size === 0;
  }

  clear() {
    this.#head = null;
    this.#size = 0;
  }
}