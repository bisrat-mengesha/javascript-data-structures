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

  insertAt(index, value) {
    if (index < 0  || index > this.#size) {
      return false;
    }
    if (index === 0) {
      this.prepend(value);
      return true;
    }
    const node = new Node(value);
    const previous = this.#getNode(index - 1);
    node.next = previous.next;
    previous.next = node;
    this.#size++;
    return true;
  }

  removeAt(index) {
    if (index < 0 || index >= this.#size) {
      return undefined;
    }
    let removed = this.#head;
    if (index === 0) {
      this.#head = removed.next;
    } else {
      const previous = this.#getNode(index - 1);
      removed = previous.next;
      previous.next = removed.next;
    }
    this.#size--;
    return removed.data;
  }

  remove(value) {
    const index = this.find(value);
    if (index === -1) {
      return false;
    }
    this.removeAt(index);
    return true;
  }

  find(value) {
    return this.toArray().indexOf(value);
  }

  get(index) {
    if (index < 0 || index >= this.#size) {
      return undefined;
    }
    return this.#getNode(index).data;
  }

  toArray() {
    const result = [];
    let current = this.#head;
    while (current !== null) {
      result.push(current.data);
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

  #getNode(index) {
    let current = this.#head;
    for (let i = 0; i < index; i++) {
      current = current.next;
    }
    return current;
  }
}