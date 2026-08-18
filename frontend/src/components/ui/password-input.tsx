import { useState } from "react";
import { Eye, EyeClosed, Lock } from "lucide-react";
import { Input, type InputProps } from "./input";

export function PasswordInput(props: Omit<InputProps, "type" | "icon" | "rightSlot">) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      {...props}
      type={visible ? "text" : "password"}
      icon={Lock}
      rightSlot={
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          className="flex cursor-pointer items-center text-gray-400 hover:text-gray-600"
          aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
        >
          {visible ? <Eye className="size-5" /> : <EyeClosed className="size-5" />}
        </button>
      }
    />
  );
}
