import { type UseFormRegister, type FieldErrors, type FieldPath } from "react-hook-form";

interface AddressInputsProps<T> {
  register: UseFormRegister<any>;
  errors: FieldErrors<any>;
  fieldPath: FieldPath<any>;
}

export default function AddressInputs<T>({ 
  register, 
  errors, 
  fieldPath 
}: AddressInputsProps<T>) {
  return (
    <div className="space-y-4">
      <h4 className="text-md font-medium text-gray-600 border-b pb-1">
        Address Information
      </h4>
      
      {/* Street Field */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Street
        </label>
        <input
          type="text"
          placeholder="Enter street address"
          {...register(`${fieldPath}.street` as FieldPath<T>)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors && (errors as any)?.[fieldPath]?.street && (
          <p className="text-red-500 text-sm mt-1">
            {(errors as any)[fieldPath]?.street?.message}
          </p>
        )}
      </div>

      {/* City Field */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          City
        </label>
        <input
          type="text"
          placeholder="Enter city"
          {...register(`${fieldPath}.city` as any)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors && (errors as any)?.[fieldPath]?.city && (
          <p className="text-red-500 text-sm mt-1">
            {(errors as any)[fieldPath]?.city?.message}
          </p>
        )}
      </div>
    </div>
  );
}
