import { useForm, useWatch, type Control } from "react-hook-form";
import InputField from "~/components/InputField";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "~/components/ui/button";
import { toast } from "sonner";
import { DialogExample } from "~/components/DialogExample";
import { PopoverExample } from "~/components/PopoverExample";
import { PopoverEnhancement } from "~/components/PopoverEnhancement";

const schema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(6, "Password too short"),
});

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<z.infer<typeof schema>>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(schema),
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
        {errors.password && (
          <p className="text-red-500">{errors.password.message}</p>
        )}

        <Button type="submit">Login</Button>
        <Button asChild className="bg-blue-500 text-white p-2 rounded-md">
          <a href="/forms">Go</a>
        </Button>

        <Button
          onClick={() =>
            toast.error("ERROR!", {
              description: "Your changes have been saved.",
              action: {
                label: "Undo",
                onClick: () => console.log("Undo"),
              },
              className: "bg-red-500 text-white p-2 rounded-md",
              style: {
                backgroundColor: "orange",
                color: "white",
                borderRadius: "5px",
                padding: "10px",
                fontSize: "16px",
              },
            })
          }
        >
          Show Toast
        </Button>
        {/* <button className="bg-blue-500 text-white p-2 rounded-md" type="submit">
          Login
        </button> */}
      </form>

      <div className="flex gap-4 p-4">
        <DialogExample />
        <PopoverExample />
        <PopoverEnhancement />
      </div>

      <LivePreview control={control} />
    </>
  );
}

function LivePreview({ control }: { control: Control<any> }) {
  const [email] = useWatch({ control, name: ["email"] });

  return <p> Hello, {email}</p>;
}

export default Login;
