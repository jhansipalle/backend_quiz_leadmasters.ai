import express from "express";
import cors from "cors";

const app = express();
const port = 3000;

app.use(cors()); // Allow all origins
app.use(express.json());

// Sample questions
const SAMPLE_QUESTIONS = [
  {
    id: "q1",
    text: "Which hook is used for side effects in React?",
    options: [
      { id: "a", label: "useState" },
      { id: "b", label: "useEffect" },
      { id: "c", label: "useMemo" },
      { id: "d", label: "useRef" },
    ],
    correctOptionId: "b",
  },
  {
    id: "q2",
    text: "Which method is used to create a React component from a function?",
    options: [
      { id: "a", label: "function Component() { ... }" },
      { id: "b", label: "new Component()" },
      { id: "c", label: "Component.create()" },
      { id: "d", label: "React.component()" },
    ],
    correctOptionId: "a",
  },
  {
    id: "q3",
    text: "What prop in a list helps React identify which items have changed?",
    options: [
      { id: "a", label: "id" },
      { id: "b", label: "key" },
      { id: "c", label: "index" },
      { id: "d", label: "name" },
    ],
    correctOptionId: "b",
  },
  {
    id: "q4",
    text: "Which hook returns a memoized value?",
    options: [
      { id: "a", label: "useMemo" },
      { id: "b", label: "useCallback" },
      { id: "c", label: "useReducer" },
      { id: "d", label: "useLayoutEffect" },
    ],
    correctOptionId: "a",
  },
];

// Routes
app.get("/api/Questions", (req, res) => {
  res.json(SAMPLE_QUESTIONS);
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
