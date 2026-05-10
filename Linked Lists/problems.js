

class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

class DoublyNode {
  constructor(val = 0) {
    this.val = val;
    this.next = null;
    this.prev = null;
  }
}

function arrayToList(arr) {
  let dummy = new ListNode();
  let current = dummy;

  for (const num of arr) {
    current.next = new ListNode(num);
    current = current.next;
  }

  return dummy.next;
}

function listToArray(head) {
  let result = [];

  while (head) {
    result.push(head.val);
    head = head.next;
  }

  return result;
}

function compareArrays(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function runTest(name, actual, expected) {
  const passed = JSON.stringify(actual) === JSON.stringify(expected);

  console.log(
    `${passed ? "✅" : "❌"} ${name}`,
    "\nExpected:",
    expected,
    "\nGot:",
    actual,
    "\n"
  );
}

// =====================================================
// 1. REVERSE LINKED LIST
// =====================================================

function reverseList(head) {
  // WRITE YOUR SOLUTION HERE
}

{
  const head = arrayToList([1, 2, 3, 4, 5]);
  const result = reverseList(head);

  runTest(
    "Reverse Linked List",
    listToArray(result),
    [5, 4, 3, 2, 1]
  );
}

// =====================================================
// 2. MIDDLE OF THE LINKED LIST
// =====================================================

function middleNode(head) {
  // WRITE YOUR SOLUTION HERE
}

{
  const head = arrayToList([1, 2, 3, 4, 5]);
  const result = middleNode(head);

  runTest(
    "Middle Node",
    result.val,
    3
  );
}

// =====================================================
// 3. REMOVE NTH NODE FROM END
// =====================================================

function removeNthFromEnd(head, n) {
  // WRITE YOUR SOLUTION HERE
}

{
  const head = arrayToList([1, 2, 3, 4, 5]);
  const result = removeNthFromEnd(head, 2);

  runTest(
    "Remove Nth Node From End",
    listToArray(result),
    [1, 2, 3, 5]
  );
}

// =====================================================
// 4. MERGE TWO SORTED LISTS
// =====================================================

function mergeTwoLists(list1, list2) {
  // WRITE YOUR SOLUTION HERE
}

{
  const l1 = arrayToList([1, 2, 4]);
  const l2 = arrayToList([1, 3, 4]);

  const result = mergeTwoLists(l1, l2);

  runTest(
    "Merge Two Sorted Lists",
    listToArray(result),
    [1, 1, 2, 3, 4, 4]
  );
}

// =====================================================
// 5. LINKED LIST CYCLE
// =====================================================

function hasCycle(head) {
  // WRITE YOUR SOLUTION HERE
}

{
  const head = arrayToList([3, 2, 0, -4]);

  let tail = head;
  let cycleNode = head.next;

  while (tail.next) {
    tail = tail.next;
  }

  tail.next = cycleNode;

  runTest(
    "Linked List Cycle",
    hasCycle(head),
    true
  );
}

// =====================================================
// 6. PALINDROME LINKED LIST
// =====================================================

function isPalindrome(head) {
  // WRITE YOUR SOLUTION HERE
}

{
  const head = arrayToList([1, 2, 2, 1]);

  runTest(
    "Palindrome Linked List",
    isPalindrome(head),
    true
  );
}

// =====================================================
// 7. INTERSECTION OF TWO LINKED LISTS
// =====================================================

function getIntersectionNode(headA, headB) {
  // WRITE YOUR SOLUTION HERE
}

{
  const common = arrayToList([8, 4, 5]);

  const headA = new ListNode(4);
  headA.next = new ListNode(1);
  headA.next.next = common;

  const headB = new ListNode(5);
  headB.next = new ListNode(6);
  headB.next.next = new ListNode(1);
  headB.next.next.next = common;

  const result = getIntersectionNode(headA, headB);

  runTest(
    "Intersection Of Linked Lists",
    result.val,
    8
  );
}

// =====================================================
// 8. ODD EVEN LINKED LIST
// =====================================================

function oddEvenList(head) {
  // WRITE YOUR SOLUTION HERE
}

{
  const head = arrayToList([1, 2, 3, 4, 5]);
  const result = oddEvenList(head);

  runTest(
    "Odd Even Linked List",
    listToArray(result),
    [1, 3, 5, 2, 4]
  );
}

// =====================================================
// 9. ROTATE LIST
// =====================================================

function rotateRight(head, k) {
  // WRITE YOUR SOLUTION HERE
}

{
  const head = arrayToList([1, 2, 3, 4, 5]);
  const result = rotateRight(head, 2);

  runTest(
    "Rotate List",
    listToArray(result),
    [4, 5, 1, 2, 3]
  );
}

// =====================================================
// 10. SWAP NODES IN PAIRS
// =====================================================

function swapPairs(head) {
  // WRITE YOUR SOLUTION HERE
}

{
  const head = arrayToList([1, 2, 3, 4]);
  const result = swapPairs(head);

  runTest(
    "Swap Nodes In Pairs",
    listToArray(result),
    [2, 1, 4, 3]
  );
}

// =====================================================
// 11. REORDER LIST
// =====================================================

function reorderList(head) {
  // MODIFY IN PLACE
}

{
  const head = arrayToList([1, 2, 3, 4]);

  reorderList(head);

  runTest(
    "Reorder List",
    listToArray(head),
    [1, 4, 2, 3]
  );
}

// =====================================================
// 12. PARTITION LIST
// =====================================================

function partition(head, x) {
  // WRITE YOUR SOLUTION HERE
}

{
  const head = arrayToList([1, 4, 3, 2, 5, 2]);
  const result = partition(head, 3);

  runTest(
    "Partition List",
    listToArray(result),
    [1, 2, 2, 4, 3, 5]
  );
}

// =====================================================
// 13. DELETE DUPLICATES FROM SORTED LIST
// =====================================================

function deleteDuplicates(head) {
  // WRITE YOUR SOLUTION HERE
}

{
  const head = arrayToList([1, 1, 2, 3, 3]);
  const result = deleteDuplicates(head);

  runTest(
    "Delete Duplicates",
    listToArray(result),
    [1, 2, 3]
  );
}

// =====================================================
// 14. CIRCULAR LINKED LIST CHECK
// =====================================================

function isCircular(head) {
  // WRITE YOUR SOLUTION HERE
}

{
  const head = arrayToList([1, 2, 3, 4]);

  let tail = head;
  while (tail.next) {
    tail = tail.next;
  }

  tail.next = head;

  runTest(
    "Circular Linked List Check",
    isCircular(head),
    true
  );
}

// =====================================================
// 15. REVERSE DOUBLY LINKED LIST
// =====================================================

function reverseDoubly(head) {
  // WRITE YOUR SOLUTION HERE
}

function doublyToArray(head) {
  const result = [];

  while (head) {
    result.push(head.val);
    head = head.next;
  }

  return result;
}

{
  const a = new DoublyNode(1);
  const b = new DoublyNode(2);
  const c = new DoublyNode(3);

  a.next = b;
  b.prev = a;

  b.next = c;
  c.prev = b;

  const result = reverseDoubly(a);

  runTest(
    "Reverse Doubly Linked List",
    doublyToArray(result),
    [3, 2, 1]
  );
}

// =====================================================
// 16. ADD TWO NUMBERS
// =====================================================

function addTwoNumbers(l1, l2) {
  // WRITE YOUR SOLUTION HERE
}

{
  const l1 = arrayToList([2, 4, 3]);
  const l2 = arrayToList([5, 6, 4]);

  const result = addTwoNumbers(l1, l2);

  runTest(
    "Add Two Numbers",
    listToArray(result),
    [7, 0, 8]
  );
}

// =====================================================
// 17. SORT LINKED LIST
// =====================================================

function sortList(head) {
  // WRITE YOUR SOLUTION HERE
}

{
  const head = arrayToList([4, 2, 1, 3]);
  const result = sortList(head);

  runTest(
    "Sort Linked List",
    listToArray(result),
    [1, 2, 3, 4]
  );
}

// =====================================================
// 18. LRU CACHE (DOUBLY LINKED LIST + MAP)
// =====================================================

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;

    // COMPLETE THE IMPLEMENTATION
  }

  get(key) {
    // WRITE YOUR SOLUTION HERE
  }

  put(key, value) {
    // WRITE YOUR SOLUTION HERE
  }
}

{
  const lru = new LRUCache(2);

  lru.put(1, 1);
  lru.put(2, 2);

  const a = lru.get(1);

  lru.put(3, 3);

  const b = lru.get(2);

  runTest(
    "LRU Cache",
    [a, b],
    [1, -1]
  );
}