import { FormProvider, useForm, useWatch, type Control } from "react-hook-form";
import InputField from "~/components/InputField";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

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

// const DateRangeSchema = z
//   .object({
//     startDate: z.date(),
//     endDate: z.date(),
//   })
//   .superRefine((data, ctx) => {
//     if (data.endDate < data.startDate) {
//       ctx.addIssue({
//         code: "custom",
//         message: "End date must be after start date",
//         path: ["endDate"],
//       });
//     }

//     // another condition (example)
//     if (data.startDate < new Date("2020-01-01")) {
//       ctx.addIssue({
//         code: "custom",
//         message: "Start date must be after 2020",
//         path: ["startDate"],
//       });
//     }
// });

// const DateRangeSchema = z
//   .object({
//     startDate: z.date(),
//     endDate: z.date(),
//   })
//   .refine((data) => data.endDate >= data.startDate, {
//     message: "End date must be after start date",
//     path: ["endDate"],
// });

// const schema = z.object({
//   user: z.object({
//     name: z.string().min(2),
//     address: z.object({
//       street: z.string(),
//       city: z.string(),
//     }),
//   }),
// });

// const schema = z.record(
//   z.string().min(1), // key: string
//   z.number().min(0)  // value: number
// );

// schema.parse({ apples: 5, bananas: 10 });

// const schema = z.object({
//   age: z.coerce.number().int().min(18),
// });

// const priceSchema = z.string().transform((val) => parseFloat(val.replace("$", "")));
// priceSchema.parse("$12.99");
// const schema = z.object({
//   user: z.object({
//     name: z.string().min(2),
//     emails: z.array(
//       z.string().pipe(z.string().email())
//     );
//     address: z.object({
//       street: z.string(),
//       city: z.string(),
//     }),
//   }),
// });
