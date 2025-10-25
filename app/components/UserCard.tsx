import { type UseFormRegister, type FieldErrors, type FieldPath } from "react-hook-form";
import UserInput from "./UserInput";

interface UserCardProps {
  register: UseFormRegister<any>;
  errors: FieldErrors<any>;
  fieldPath: FieldPath<any>;
  userIndex: number;
  totalUsers: number;
  onRemove: () => void;
}

export default function UserCard<T>({ 
  register, 
  errors, 
  fieldPath,
  userIndex,
  totalUsers,
  onRemove
}: UserCardProps) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-700">
          User {userIndex + 1}
        </h3>
        {totalUsers > 1 && (
          <button
            type="button"
            onClick={onRemove}
            className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
          >
            Remove User
          </button>
        )}
      </div>

      <UserInput 
        register={register}
        errors={errors}
        fieldPath={fieldPath}
      />
    </div>
  );
}
