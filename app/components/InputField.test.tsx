import { describe, it, expect } from "vitest";
import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import InputField from "./InputField";

describe("InputField", () => {
  it("renders label with correct name", () => {
    const TestComponent = () => {
      const { control } = useForm({
        defaultValues: {
          email: "",
        },
      });
      return <InputField name="email" control={control} />;
    };

    render(<TestComponent />);
    const label = screen.getByLabelText("email");
    expect(label).toBeInTheDocument();
  });

  it("renders input field with correct name", () => {
    const TestComponent = () => {
      const { control } = useForm({
        defaultValues: {
          username: "",
        },
      });
      return <InputField name="username" control={control} />;
    };

    render(<TestComponent />);
    const input = screen.getByPlaceholderText("Enter username");
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute("name", "username");
  });

  it("displays placeholder text correctly", () => {
    const TestComponent = () => {
      const { control } = useForm({
        defaultValues: {
          password: "",
        },
      });
      return <InputField name="password" control={control} />;
    };

    render(<TestComponent />);
    const input = screen.getByPlaceholderText("Enter password");
    expect(input).toBeInTheDocument();
  });

  it("allows user to type in the input field", async () => {
    const user = userEvent.setup();
    const TestComponent = () => {
      const { control } = useForm({
        defaultValues: {
          email: "",
        },
      });
      return <InputField name="email" control={control} />;
    };

    render(<TestComponent />);
    const input = screen.getByPlaceholderText("Enter email") as HTMLInputElement;
    
    await user.type(input, "test@example.com");
    expect(input.value).toBe("test@example.com");
  });

  it("displays error message when field has validation error", async () => {
    const schema = z.object({
      email: z.string().min(1, "Email is required"),
    });

    const TestComponent = () => {
      const { control, handleSubmit } = useForm({
        defaultValues: {
          email: "",
        },
        resolver: zodResolver(schema),
        mode: "onChange",
      });

      return (
        <form onSubmit={handleSubmit(() => {})}>
          <InputField name="email" control={control} />
          <button type="submit">Submit</button>
        </form>
      );
    };

    render(<TestComponent />);
    const submitButton = screen.getByText("Submit");
    
    // Trigger validation by submitting empty form
    await userEvent.click(submitButton);
    
    // Wait for error message to appear
    await waitFor(() => {
      expect(screen.getByText("Email is required")).toBeInTheDocument();
    });
  });

  it("does not display error message when field has no error", () => {
    const TestComponent = () => {
      const { control } = useForm({
        defaultValues: {
          email: "",
        },
      });
      return <InputField name="email" control={control} />;
    };

    render(<TestComponent />);
    const errorMessages = screen.queryAllByText(/is required/i);
    expect(errorMessages.length).toBe(0);
  });

  it("applies correct CSS classes to input", () => {
    const TestComponent = () => {
      const { control } = useForm({
        defaultValues: {
          email: "",
        },
      });
      return <InputField name="email" control={control} />;
    };

    render(<TestComponent />);
    const input = screen.getByPlaceholderText("Enter email");
    expect(input).toHaveClass("border", "border-gray-300", "rounded-md", "p-2");
  });

  it("associates label with input using htmlFor/id", () => {
    const TestComponent = () => {
      const { control } = useForm({
        defaultValues: {
          email: "",
        },
      });
      return <InputField name="email" control={control} />;
    };

    render(<TestComponent />);
    const label = screen.getByText("email");
    const input = screen.getByPlaceholderText("Enter email");
    
    expect(label).toHaveAttribute("for", "email");
    // The input should have the name attribute which connects it to the label
    expect(input).toHaveAttribute("name", "email");
  });

  it("works with react-hook-form integration", async () => {
    const user = userEvent.setup();
    let formData: any = {};

    const TestComponent = () => {
      const { control, handleSubmit } = useForm({
        defaultValues: {
          email: "",
        },
      });

      const onSubmit = (data: any) => {
        formData = data;
      };

      return (
        <form onSubmit={handleSubmit(onSubmit)}>
          <InputField name="email" control={control} />
          <button type="submit">Submit</button>
        </form>
      );
    };

    render(<TestComponent />);
    const input = screen.getByPlaceholderText("Enter email") as HTMLInputElement;
    const submitButton = screen.getByText("Submit");

    await user.type(input, "user@example.com");
    await user.click(submitButton);

    expect(formData.email).toBe("user@example.com");
  });

  it("uses defaultValue from useController", () => {
    const TestComponent = () => {
      const { control } = useForm({
        defaultValues: {
          email: "default@example.com",
        },
      });
      return <InputField name="email" control={control} />;
    };

    render(<TestComponent />);
    const input = screen.getByPlaceholderText("Enter email") as HTMLInputElement;
    expect(input.value).toBe("default@example.com");
  });

  it("handles multiple InputFields independently", async () => {
    const user = userEvent.setup();
    const TestComponent = () => {
      const { control } = useForm({
        defaultValues: {
          email: "",
          password: "",
        },
      });
      return (
        <>
          <InputField name="email" control={control} />
          <InputField name="password" control={control} />
        </>
      );
    };

    render(<TestComponent />);
    const emailInput = screen.getByPlaceholderText("Enter email") as HTMLInputElement;
    const passwordInput = screen.getByPlaceholderText("Enter password") as HTMLInputElement;

    await user.type(emailInput, "test@example.com");
    await user.type(passwordInput, "secret123");

    expect(emailInput.value).toBe("test@example.com");
    expect(passwordInput.value).toBe("secret123");
  });
});

