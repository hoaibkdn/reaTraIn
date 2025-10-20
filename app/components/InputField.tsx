import { memo, useRef, useState } from "react";
import { useController, type Control } from "react-hook-form";

function InputField({
  name,
  control,
}: {
  name: string;
  control: Control<any>;
}) {
  const { field, fieldState } = useController({
    name,
    control,
    rules: { required: "Email is required" },
    defaultValue: "",
  });

  console.log("fieldState ", fieldState);

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name}>{name}</label>
      <input
        className="border border-gray-300 rounded-md p-2"
        {...field}
        placeholder={`Enter ${name}`}
      />
      {fieldState.error && (
        <p className="text-red-500">{fieldState.error.message}</p>
      )}
    </div>
  );
}

export default InputField;


function ControlledExample() {
  const [name, setName] = useState("Sydexa");

  return (
    <form>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>👋 Hello, {name}</p>
    </form>
  );
}

function UncontrolledExample() {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Value:", inputRef.current?.value ?? "");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input ref={inputRef} defaultValue="Sydexa" />
      <button type="submit">Submit</button>
    </form>
  );
}
