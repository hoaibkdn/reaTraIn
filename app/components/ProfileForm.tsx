import { useFormContext } from "react-hook-form";
import AddressFields from "./AddressFields";

function ProfileForm() {
    const { register } = useFormContext();
    return (
      <>
        <input className="border border-gray-300 rounded-md p-2" {...register("name")} placeholder="Name" />
        <AddressFields />
      </>
    );
  }

  export default ProfileForm;