The task consists of creating a functional React component that manages a to-do list by retrieving the initial data, initially from local storage and, if not present, from a mock API, and automatically saving changes after pressing the Enter key on the keyboard.
The hooks used were:
- useState -> to manage the list of tasks (list), the input text (newTask);
- useEffect in three modes -> mounting for data retrieval from MockAPI, updating for automatic saving in localStorage, cleaning up messages or actions when the component is dismantled.

