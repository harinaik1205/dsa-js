# Pushing pesudocode:

1. Define a function/method that accepts a `val` parameter.
2. Create a new `Node` using the value passed to the function.
3. Check if there is no `head` property on the list
   - If empty, set **both** `this.head` and `this.tail` to point to the newly created node.
4. Otherwise:
   - Set the `.next` property on the current `this.tail` to be the new node.
   - Update `this.tail` on the list to point to the newly created node.
5. Increment the `length` property of the list by `1`.
6. Return the `linked list`
