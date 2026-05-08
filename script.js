function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

const original = {
  name: "Afifa",
  age: 22,
  skills: ["HTML", "CSS", "JavaScript"]
};

const cloned = deepClone(original);

cloned.name = "Fatima";

console.log("Original Object:", original);
console.log("Cloned Object:", cloned);

function debounce(func, delay) {
  let timeout;

  return function () {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      func();
    }, delay);
  };
}

function showMessage() {
  console.log("Button Clicked!");
}

const debouncedClick = debounce(showMessage, 1000);

document
  .getElementById("debounceBtn")
  .addEventListener("click", debouncedClick);


  async function fetchData(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();

    console.log("Fetched Data:", data);

  } catch (error) {
    console.error("Fetch Error:", error.message);
  }
}

fetchData("https://jsonplaceholder.typicode.com/users");


function groupBy(array, key) {
  return array.reduce((result, currentValue) => {

    const groupKey = currentValue[key];

    if (!result[groupKey]) {
      result[groupKey] = [];
    }

    result[groupKey].push(currentValue);

    return result;

  }, {});
}

const people = [
  { name: "Ali", city: "Lahore" },
  { name: "Sara", city: "Karachi" },
  { name: "Ahmed", city: "Lahore" }
];

const groupedPeople = groupBy(people, "city");

console.log(groupedPeople);
