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
    defaultValue: "",
  });

  console.log("fieldState ", fieldState);

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name}>{name}</label>
      <input
        id={name}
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
