import { useEffect, useState } from "react";
import "./App.css";
import { Task } from "./Task";

function App() {
  const [text, setText] = useState("");
  const [array, setArray] = useState([]);
  const [active, setActive] = useState("All");
  const [filtered, setfiltered] = useState([]);
  const completedCount = array.filter((item) => item.done == true).length;

  function handletext() {
    setArray([...array, { text: text, done: false }]);
    setText("");
  }
  function handleComplete(index) {
    setArray(
      array.map((item, i) =>
        i === index ? { text: item.text, done: !item.done } : item
      )
    );
  }

  function handleClear() {
    const clear = array.filter((item) => item.done !== true);
    setArray(clear);
  }
  function handleClears() {
    const message = "Та бүх COMPLETED Task-уудыг устгахдаа итгэлтэй байна уу?";
    if (confirm(message) == true) {
      handleClear();
    } else {
      message = "You canceled";
    }
  }
  // console.log(array);

  useEffect(() => {
    if (active === "All") {
      setfiltered(array);
    } else if (active === "Active") {
      setfiltered(array.filter((item) => item.done == false));
    } else if (active === "Completed") {
      setfiltered(array.filter((item) => item.done == true));
    }
    console.log(active, array);
  }, [array, active]);

  function handleDelete(index) {
    setArray(array.filter((_, i) => i !== index));
    // console.log(handleDelete);
  }

  return (
    <>
      <h1>To-Do-List</h1>
      <div className="div">
        <input
          className="input"
          value={text}
          placeholder="Add a new task"
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={handletext}>Add</button>
      </div>
      <div className="div">
        <button onClick={() => setActive("All")}>All</button>
        <button onClick={() => setActive("Active")}>Active</button>
        <button onClick={() => setActive("Completed")}>Completed</button>
      </div>
      <div>
        {filtered.map((item, index) => {
          return (
            <Task
              item={item}
              index={index}
              key={index}
              handleDelete={handleDelete}
              handleComplete={handleComplete}
            />
          );
        })}
      </div>
      {filtered.length === 0 && (
        <h3 className="text">No tasks yet. Add one above!</h3>
      )}
      {array.length > 0 && (
        <div className="check">
          <p>
            {completedCount} of {array.length} task completed
          </p>
          <button className="clear" onClick={handleClears}>
            Clear Completed
          </button>
        </div>
      )}
      <h3 className="text">
        Powered by <a href="https://pinecone.mn/">Pinecone academy</a>
      </h3>
    </>
  );
}

export default App;
