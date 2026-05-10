
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

function arrayToList(arr) {
  let dummy = new ListNode();
  let curr = dummy;

  for (const n of arr) {
    curr.next = new ListNode(n);
    curr = curr.next;
  }

  return dummy.next;
}

function listToArray(head) {
  const arr = [];

  while (head) {
    arr.push(head.val);
    head = head.next;
  }

  return arr;
}

// 1
function reverseList(head) {
  let prev = null;

  while (head) {
    const next = head.next;
    head.next = prev;
    prev = head;
    head = next;
  }

  return prev;
}

// 2
function middleNode(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
}

// 3
function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head);

  let left = dummy;
  let right = dummy;

  for (let i = 0; i <= n; i++) {
    right = right.next;
  }

  while (right) {
    left = left.next;
    right = right.next;
  }

  left.next = left.next.next;

  return dummy.next;
}

// 4
function mergeTwoLists(list1, list2) {
  const dummy = new ListNode();
  let curr = dummy;

  while (list1 && list2) {
    if (list1.val < list2.val) {
      curr.next = list1;
      list1 = list1.next;
    } else {
      curr.next = list2;
      list2 = list2.next;
    }

    curr = curr.next;
  }

  curr.next = list1 || list2;

  return dummy.next;
}

// 5
function hasCycle(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) return true;
  }

  return false;
}

// 6
function isPalindrome(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  let prev = null;

  while (slow) {
    const next = slow.next;
    slow.next = prev;
    prev = slow;
    slow = next;
  }

  let left = head;
  let right = prev;

  while (right) {
    if (left.val !== right.val) return false;

    left = left.next;
    right = right.next;
  }

  return true;
}