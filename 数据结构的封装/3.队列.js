export class Queue {
  constructor() {
    this.items = [] 
  }
  // 入队
  enqueue(item) {
    this.items.push(item)
  }
  // 出队
  dequeue(item) {
    if(this.isEmpty()) return null;

    return this.items.shift(item)
  }
  // 查看队首的元素
  front() {
    console.log(this.isEmpty())
    return !this.isEmpty() ? this.items[this.items.length - 1] : null
  }
  // 判断是否为空
  isEmpty() {
    return this.items.length === 0
  }
  // 获取队列长度
  size() {
    return this.items.length
  }
  // 清空队列
  clear() {
    this.items = []
  }
  toString() {
    return this.items.join(',')
  }
}