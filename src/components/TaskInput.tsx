import { useState } from "react";

interface TaskInputProps {
  onAdd: (title: string) => void;
}

const TaskInput = ({ onAdd }: TaskInputProps) => {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    onAdd(value);
    setValue("");
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Digite uma tarefa..."
        style={{ padding: "8px", width: "70%" }}
      />
      <button
        onClick={handleAdd}
        style={{ padding: "8px 12px", marginLeft: "8px" }}
      >
        Adicionar
      </button>
    </div>
  );
};

export default TaskInput;
