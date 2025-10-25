import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import UserCard from "~/components/UserCard";

const schema = z.object({
  users: z.array(
    z.object({
      name: z.string().min(2, "Name must be at least 2 characters"),
      address: z.object({
        street: z.string().min(1, "Street is required"),
        city: z.string().min(1, "City is required"),
      }),
    })
  ).min(1, "At least one user is required"),
});

type NestedFormData = z.infer<typeof schema>;

export default function NestedForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<NestedFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      users: [
        {
          name: "",
          address: {
            street: "",
            city: "",
          },
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "users",
  });

  const submitData = (data: NestedFormData) => {
    console.log("Nested form data:", data);
    // Handle form submission here
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Dynamic Nested Form with Zod Validation
      </h2>

      <form onSubmit={handleSubmit(submitData)} className="space-y-6">
        {/* Dynamic Users Section */}
        {fields.map((field, index) => (
          <UserCard
            key={field.id}
            register={register}
            errors={errors}
            fieldPath={`users.${index}` as any}
            userIndex={index}
            totalUsers={fields.length}
            onRemove={() => remove(index)}
          />
        ))}

        {/* Add User Button */}
        <button
          type="button"
          onClick={() => append({ name: "", address: { street: "", city: "" } })}
          className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
        >
          ➕ Add Another User
        </button>

        {/* Global Form Errors */}
        {errors.users && (
          <div className="bg-red-50 border border-red-200 rounded-md p-3">
            <p className="text-red-600 text-sm">
              {errors.users.message}
            </p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Submit Form ({fields.length} user{fields.length !== 1 ? 's' : ''})
        </button>
      </form>
    </div>
  );
}
