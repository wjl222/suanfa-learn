function Stack() {
  this.items = [];
}

Stack.prototype.push = function(element) {
  this.items.push(element);
};

Stack.prototype.pop = function() {
  return this.items.pop();
};

Stack.prototype.peek = function() {
  return this.items[this.items.length - 1];
};

Stack.prototype.isEmpty = function() {
  return this.items.length === 0;
};

Stack.prototype.size = function() {
  return this.items.length;
};

Stack.prototype.toString = function() {
  return this.items.join(' ');
}

// 测试
function decToBin(val) {
  const stack = new Stack();
  while (val > 0) {
    stack.push(val % 2)
    debugger
    val = Math.floor(val / 2)
  }
  console.log(stack)
}

decToBin(100)