import { type UseFormRegister, type FieldErrors, type FieldPath } from "react-hook-form";
import AddressInputs from "./AddressInputs";

interface UserInputProps {
    register: UseFormRegister<any>;
    errors: FieldErrors<any>;
    fieldPath: FieldPath<any>;
}

export default function UserInput({ 
  register, 
  errors, 
  fieldPath 
}: UserInputProps) {
  return (
    <div className="space-y-4">
      {/* Name Field */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Name
        </label>
        <input
          type="text"
          placeholder="Enter user name"
          {...register(`${fieldPath}.name` as any)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors && (errors as any)?.[fieldPath]?.name && (
          <p className="text-red-500 text-sm mt-1">
            {(errors as any)[fieldPath]?.name?.message}
          </p>
        )}
      </div>

      {/* Address Section */}
      <AddressInputs 
        register={register}
        errors={errors}
        fieldPath={`${fieldPath}.address` as any}
      />
    </div>
  );
}
