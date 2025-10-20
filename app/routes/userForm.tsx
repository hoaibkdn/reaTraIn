import { useForm, useFieldArray } from "react-hook-form";
import InputField from "~/components/InputField";

function UserForm() {
  const { control, register, handleSubmit } = useForm({
    defaultValues: {
      users: [{ name: "Sydexa" }],
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "users" // Must match the field path in defaultValues
  });

  const submitData = (data: any) => {
    console.log("data users ", data.users);
  };

  return (
    <form className="flex flex-col gap-2 w-1/2 p-4" onSubmit={handleSubmit(submitData)}>
      {fields.map((field, index) => (
        <div key={field.id}>
          <InputField name={`users.${index}.name`} control={control} />
          <button className="bg-red-500 text-white p-2 rounded-md" type="button" onClick={() => remove(index)}>❌</button>
        </div>
      ))}
      <button className="bg-green-500 text-white p-2 rounded-md" type="button" onClick={() => append({ name: "" })}>➕ Add user</button>
      <button className="bg-blue-500 text-white p-2 rounded-md" type="submit">Submit</button>
    </form>
  );
}

export default UserForm;