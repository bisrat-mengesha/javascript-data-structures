export class Queue {
    #items;
  
    constructor() {
      this.#items = [];
    }
  
    enqueue(value) {
      this.#items.push(value);
    }
  
    dequeue() {
      return this.#items.shift();
    }
  
    front() {
      return this.#items[0];
    }
  
    rear() {
      return this.#items[this.#items.length - 1];
    }
  
    isEmpty() {
      return this.#items.length === 0;
    }
  
    size() {
      return this.#items.length;
    }
  
    clear() {
      this.#items = [];
    }
  }