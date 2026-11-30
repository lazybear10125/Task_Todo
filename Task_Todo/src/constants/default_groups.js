export const defaultGroups = [
  {
    id: 1,
    type: "todo",
    title: "To do",
    tasks: [
      { id: 1, title: "Task1", description: "Des task 1", status: 1 },
      { id: 2, title: "Task2", description: "Des task 2", status: 1 },
      { id: 3, title: "Task3", description: "Des task 3", status: 1 },
    ],
  },
  {
    id: 2,
    type: "inprogress",
    title: "In progress",
    tasks: [
      { id: 4, title: "Task4", description: "Des task 4", status: 2 },
      { id: 5, title: "Task5", description: "Des task 5", status: 2 },
      { id: 6, title: "Task6", description: "Des task 6", status: 2 },
    ],
  },
  {
    id: 3,
    type: "complete",
    title: "Complete",
    tasks: [
      { id: 7, title: "Task7", description: "Des task 7", status: 3 },
      { id: 8, title: "Task8", description: "Des task 8", status: 3 },
      { id: 9, title: "Task9", description: "Des task 9", status: 3 },
    ],
  },
];

export default defaultGroups;
