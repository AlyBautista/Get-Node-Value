function getNode(llist, positionFromTail) {
    let first = llist;
    let second = llist;

    for (let i = 0; i < positionFromTail; i++) {
        if (first !== null) {
            first = first.next;
        }
    }

    while (first.next !== null) {
        first = first.next;
        second = second.next;
    }
    return second.data;
}
