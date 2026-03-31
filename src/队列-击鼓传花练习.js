import { Queue } from '../数据结构的封装/3.队列';
function jiGu(list, num) {
  const queue = new Queue()

  list.forEach(element => {queue.enqueue(element)});
  while (queue.size() > 1) {
    for (let i = 0; i < num - 1; i++) {
      queue.enqueue(queue.dequeue())
    }
    const out = queue.dequeue()
    console.log(out, '---')
  }
  console.log(queue)
  return queue.front()
}

export {jiGu}