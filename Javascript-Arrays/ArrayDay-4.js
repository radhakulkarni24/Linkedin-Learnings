// some( )- atleast one element matches
function hasHighValueTransaction(arr) {
    const result = arr.some(function (greaterNumber) {
        return greaterNumber > 100;
    })
    console.log(result);
}
hasHighValueTransaction([20, 45, 80, 90, 60]);


// every() - all elemenets matches the condition.
function checkAllStudentsPassed(arr) {
    const mark = arr.every(function (marks) {
        return marks > 35;
    })
    console.log(mark);
}
checkAllStudentsPassed([39, 67, 55, 89, 72])


// unshift()- it add the element at the begining of an array and modifies original array
//push() - it adds element at the last position in an array
function addPriorityCustomer(customer) {

    const name = "first customer";
    customer.unshift(name);

    console.log(customer);
}

addPriorityCustomer(["Customer 1", "Customer 2", "Customer 3"]);


//shift
// it removes the first element of an array anmd modify original array.
function serveCustomer(names) {
    const result = names.shift();
    console.log(result);
    console.log(names)
}

serveCustomer(["Customer 1", "Customer 2", "Customer 3"])
