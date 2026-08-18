import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@apollo/client/react";
import { Mail, UserRoundPlus } from "lucide-react";
import { LOGIN, type LoginData, type LoginVariables } from "@/graphql/mutations";
import { useAuth } from "@/lib/auth";
import { getErrorMessage } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import logo from "@/assets/logo.svg";

const loginSchema = z.object({
  email: z.email("Informe um e-mail válido."),
  password: z.string().min(1, "Informe a sua senha."),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const [login, { loading }] = useMutation<LoginData, LoginVariables>(LOGIN, {
    onCompleted: (data) => {
      signIn(data.login.token);
      navigate("/");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  function onSubmit(values: LoginFormValues) {
    void login({ variables: { input: values } });
  }

  return (
    <div className="flex min-h-screen flex-col items-center px-4 py-12">
      <img src={logo} alt="Financy" className="h-8" />
      <Card className="mt-10 w-full max-w-md p-8">
        <div className="text-center">
          <h1 className="text-xl font-bold text-gray-800">Fazer login</h1>
          <p className="mt-1 text-gray-500">Entre na sua conta para continuar</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 flex flex-col gap-4">
          <Input
            label="E-mail"
            type="email"
            icon={Mail}
            placeholder="mail@exemplo.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email")}
          />
          <PasswordInput
            label="Senha"
            placeholder="Digite sua senha"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register("password")}
          />

          <div className="flex items-center justify-between">
            <Checkbox label="Lembrar-me" />
            <span className="cursor-pointer text-sm font-medium text-brand-base hover:underline">
              Recuperar senha
            </span>
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Entrando..." : "Entrar"}
          </Button>
        </form>

        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-sm text-gray-500">ou</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        <p className="text-center text-sm text-gray-500">Ainda não tem uma conta?</p>
        <Button asChild variant="outline" className="mt-4 w-full">
          <Link to="/signup">
            <UserRoundPlus />
            Criar conta
          </Link>
        </Button>
      </Card>
    </div>
  );
}
