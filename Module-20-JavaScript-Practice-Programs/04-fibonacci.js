function fibonacci(count) {
    let a = 0;
    let b = 1;

    for (let i = 0; i < count; i++) {
        console.log(a);

        let next = a + b;
        a = b;
        b = next;
    }
}

fibonacci(10);