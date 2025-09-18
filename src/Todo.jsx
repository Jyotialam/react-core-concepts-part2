export default function Todo({ todo }) {
  const { title, completed } = todo;
  console.log(todo);
  
  return (
    <div className="card">
      <h4>Task: {title}</h4>
      <p>Progress: {completed.toString()}</p>
    </div>
  );
}
