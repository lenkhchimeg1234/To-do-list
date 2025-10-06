export function Task({ item, index, handleDelete, handleComplete }) {
  return (
    <div className="input check" key={index}>
      <div className="div, textwidth">
        <input
          type="checkbox"
          onChange={(e) => handleComplete(index)}
          value={item.done}
        />
        <p style={{ textDecoration: item.done ? "line-through" : "none" }}>
          {item.text}
        </p>
      </div>
      <button className="delete" onClick={() => handleDelete(index)}>
        Delete
      </button>
    </div>
  );
}
