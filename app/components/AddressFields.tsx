import { useFormContext } from "react-hook-form";

function AddressFields() {
  const { register } = useFormContext();
  return (
    <>
      <input className="border border-gray-300 rounded-md p-2" {...register("address.street")} placeholder="Street" />
      <input className="border border-gray-300 rounded-md p-2" {...register("address.city")} placeholder="City" />
    </>
  );
}

export default AddressFields;
