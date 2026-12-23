    //ARRAY

    //for each is used to display array elemnts.
    const users = ["isbah", "usman", "ali"];
    users.forEach(user => console.log(user));

    //Map is used to change/update the array.
    const capital= users.map(user => user.toUpperCase());
    console.log(capital);

    //filter gives the array elements based on the condition.
    const filteredUsers = users.filter(user => user.length === 3);
    console.log(filteredUsers);

    // OBJECT
    const employe = [
      { id: 1, 
        name: "Isbah",
        phone: "123-456-7890" },
      { id: 2, name: "Usman", 
        phone: "098-765-4321" }
    ];
    employe.forEach(user => console.log(user));
    employe.forEach(user => console.log(user.name)); //dot notation
    ////////

    ////////////
    new Array(10).fill(0).forEach((_, i) => console.log(i + 1)); //fill method is used to fill the array with the given value.
    const arr = [1,2,3,4,5,6,7,8,9,10];
    arr.push(11);
    console.log(arr);
    arr.pop();  //remove from end
    console.log(arr);
    arr.shift();  //remove from start
    console.log(arr);
    arr.unshift(88);  //add to start
    console.log(arr);
    arr.splice(2, 0, 99); //add to specific index
    console.log(arr);
    arr.splice(2, 1);
    console.log(arr);
    console.log(arr.slice(2, 5));  //slice method is used to get the specific index of the array.
    console.log(arr.indexOf(5)); //indexOf method is used to get the index of the specific element in the array.
    console.log(arr.includes(54));
    console.log(arr.find(user => user === 5)); //find method is used to find the specific element in the array.
    console.log(arr.findIndex(user => user === 5)); //findIndex method is used to get the index of the specific element in the array.
    console.log(arr.every(user => user > 0)); //every method is used to check if all the elements in the array satisfy the condition.
    console.log(arr.filter(user => user > 5)); //filter method is used to get the specific elements in the array.
    console.log(arr.map(user => user * 2)); //map method is used to change/update the array.
    console.log(arr.reduce((acc, user) => acc + user, 0)); //reduce method is used to reduce the array to a single value.