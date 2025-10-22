import { FormProvider, useForm } from "react-hook-form";
import { Link } from "react-router";
import ProfileForm from "~/components/ProfileForm";

export default function Profile() {
  const methods = useForm();
  const onSubmit = (data: any) => console.log(data);

  return (
    <>
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <ProfileForm />
        <button className="bg-blue-500 text-white p-2 rounded-md" type="submit">Submit</button>
      </form>
    </FormProvider>
    <Link to="zod/1">Zod Form</Link>
    </>
  );
}
