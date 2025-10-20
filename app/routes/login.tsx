import { FormProvider, useForm, useWatch, type Control } from "react-hook-form";
import InputField from "~/components/InputField";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  console.log("control ", control);
  const onSubmit = (data: any) => console.log(data);

  return (
    <>
      <form
        className="flex flex-col gap-2 w-1/2 p-4"
        onSubmit={handleSubmit(onSubmit)}
      >
        {/* <label htmlFor="email">Email</label>
        <input
          className="border border-gray-300 rounded-md p-2"
          {...register("email", { required: true })}
        />
        {errors.email && <p className="text-red-500">Email is required</p>} */}
        <InputField name="email" control={control} />
        <label htmlFor="password">Password</label>
        <input
          className="border border-gray-300 rounded-md p-2"
          {...register("password")}
          type="password"
        />

        <button className="bg-blue-500 text-white p-2 rounded-md" type="submit">
          Login
        </button>
      </form>
      <LivePreview control={control} />
    </>
  );
}

function LivePreview({ control }: { control: Control<any> }) {
  const [email] = useWatch({ control, name: ["email"] });

  return <p> Hello, {email}</p>;
}

export default Login;
