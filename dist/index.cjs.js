'use strict';

function _classCallCheck(a, n) {
  if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey(o.key), o);
  }
}
function _createClass(e, r, t) {
  return r && _defineProperties(e.prototype, r), Object.defineProperty(e, "prototype", {
    writable: false
  }), e;
}
function _toPrimitive(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (String )(t);
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}

var Queue = /*#__PURE__*/function () {
  function Queue() {
    _classCallCheck(this, Queue);
    this.items = [];
  }
  // 入队
  return _createClass(Queue, [{
    key: "enqueue",
    value: function enqueue(item) {
      this.items.push(item);
    }
    // 出队
  }, {
    key: "dequeue",
    value: function dequeue(item) {
      if (this.isEmpty()) return null;
      return this.items.shift(item);
    }
    // 查看队首的元素
  }, {
    key: "front",
    value: function front() {
      console.log(this.isEmpty());
      return !this.isEmpty() ? this.items[this.items.length - 1] : null;
    }
    // 判断是否为空
  }, {
    key: "isEmpty",
    value: function isEmpty() {
      return this.items.length === 0;
    }
    // 获取队列长度
  }, {
    key: "size",
    value: function size() {
      return this.items.length;
    }
    // 清空队列
  }, {
    key: "clear",
    value: function clear() {
      this.items = [];
    }
  }, {
    key: "toString",
    value: function toString() {
      return this.items.join(',');
    }
  }]);
}();

function jiGu(list, num) {
  var queue = new Queue();
  list.forEach(function (element) {
    queue.enqueue(element);
  });
  while (queue.size() > 1) {
    for (var i = 0; i < num - 1; i++) {
      queue.enqueue(queue.dequeue());
    }
    var out = queue.dequeue();
    console.log(out, '---');
  }
  console.log(queue);
  return queue.front();
}

console.log(jiGu([1, 2, 3, 4, 5, 6, 76, 78, 8, 6], 5));
