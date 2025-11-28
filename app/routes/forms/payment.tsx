import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import z from "zod";
// import { primeNumbers, formatNumber, formatMoney, getCaret, bigArray, fibonacci } from "~/lib/mathUtils";
import { primeNumbers } from "~/lib/mathUtils";
import debounce from "lodash/debounce";

const schema = z.discriminatedUnion("paymentType", [
  z.object({  
    paymentType: z.literal("card"),
    cardNumber: z.string().regex(/^\d{16}$/, "Must be 16 digits"),
    cvc: z.string().regex(/^\d{3}$/, "Must be 3 digits"),
    expiryDate: z
      .string()
      .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Must be MM/YY format"),
  }),
  z.object({
    paymentType: z.literal("paypalX"),
    email: z.string().email("Invalid email address"),
  }),
  z.object({
    paymentType: z.literal("bank"),
    accountNumber: z
      .string()
      .min(8, "Account number must be at least 8 digits"),
    routingNumber: z.string().regex(/^\d{9}$/, "Must be 9 digits"),
  }),
]);

z.object({
  startDate: z.date(),
  endDate: z.date(),
}).superRefine((data, ctx) => {
  if (data.endDate < data.startDate) {
    ctx.addIssue({
      code: "custom",
      message: "End date must be after start date",
      path: ["endDate"],
    });
  }
});




type PaymentFormData = z.infer<typeof schema>;

export default function PaymentForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<PaymentFormData>({
    defaultValues: {
      paymentType: "card",
      cardNumber: "",
      cvc: "",
      expiryDate: "",
    },
    resolver: zodResolver(schema),
  });

  const primes = primeNumbers(100000);
  console.log("primesX ", primes);
  const watchedPaymentType = useWatch({
    control,
    name: "paymentType",
  });

  const submitData = (data: PaymentFormData) => {
    console.log("Payment data:", data);
    // Handle form submission here
  };

  const handlePaymentTypeChange = (newType: PaymentFormData["paymentType"]) => {
    // Reset form when payment type changes
    reset({
      paymentType: newType,
      cardNumber: "",
      cvc: "",
      expiryDate: "",
      email: "",
      accountNumber: "",
      routingNumber: "",
    });
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Payment Information
      </h2>

      <form onSubmit={handleSubmit(submitData)} className="space-y-4">
        {/* Payment Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Method
          </label>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                value="card"
                checked={watchedPaymentType === "card"}
                onChange={() => handlePaymentTypeChange("card")}
                className="mr-2"
              />
              <span>Credit/Debit Card</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                value="paypalX"
                checked={watchedPaymentType === "paypalX"}
                onChange={() => handlePaymentTypeChange("paypalX")}
                className="mr-2"
              />
              <span>PayPal</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                value="bank"
                checked={watchedPaymentType === "bank"}
                onChange={() => handlePaymentTypeChange("bank")}
                className="mr-2"
              />
              <span>Bank Transfer</span>
            </label>
          </div>
          {errors.paymentType && (
            <p className="text-red-500 text-sm mt-1">
              {errors.paymentType.message}
            </p>
          )}
        </div>

        {/* Dynamic Fields Based on Payment Type */}
        {watchedPaymentType === "card" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Card Number
              </label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                {...register("cardNumber")}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.cardNumber && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.cardNumber.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CVC
                </label>
                <input
                  type="text"
                  placeholder="123"
                  {...register("cvc")}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.cvc && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.cvc.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expiry Date
                </label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  {...register("expiryDate")}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.expiryDate && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.expiryDate.message}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {watchedPaymentType === "paypalX" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              PayPal Email
            </label>
            <input
              type="email"
              placeholder="your.email@example.com"
              {...register("email")}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>
        )}

        {watchedPaymentType === "bank" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Account Number
              </label>
              <input
                type="text"
                placeholder="12345678"
                {...register("accountNumber")}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.accountNumber && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.accountNumber.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Routing Number
              </label>
              <input
                type="text"
                placeholder="123456789"
                {...register("routingNumber")}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.routingNumber && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.routingNumber.message}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Submit Payment
        </button>
      </form>
    </div>
  );
}
