import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@apollo/client/react";
import { LogIn, Mail, UserRound } from "lucide-react";
import { REGISTER, type RegisterData, type RegisterVariables } from "@/graphql/mutations";
import { useAuth } from "@/lib/auth";
import { getErrorMessage } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import logo from "@/assets/logo.svg";

const signUpSchema = z.object({
  name: z.string().trim().min(3, "Informe o seu nome completo."),
  email: z.email("Informe um e-mail válido."),
  password: z.string().min(8, "A senha deve ter no mínimo 8 caracteres."),
});

type SignUpFormValues = z.infer<typeof signUpSchema>;

export function SignUpPage() {
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const [registerUser, { loading }] = useMutation<RegisterData, RegisterVariables>(
    REGISTER,
    {
      onCompleted: (data) => {
        signIn(data.register.token);
        toast.success("Conta criada com sucesso!");
        navigate("/");
      },
      onError: (error) => toast.error(getErrorMessage(error)),
    }
  );

  function onSubmit(values: SignUpFormValues) {
    void registerUser({ variables: { input: values } });
  }

  return (
    <div className="flex min-h-screen flex-col items-center px-4 py-12">
      <img src={logo} alt="Financy" className="h-8" />
      <Card className="mt-10 w-full max-w-md p-8">
        <div className="text-center">
          <h1 className="text-xl font-bold text-gray-800">Criar conta</h1>
          <p className="mt-1 text-gray-500">
            Comece a controlar suas finanças ainda hoje
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 flex flex-col gap-4">
          <Input
            label="Nome completo"
            icon={UserRound}
            placeholder="Seu nome completo"
            autoComplete="name"
            error={errors.name?.message}
            {...register("name")}
          />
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
            autoComplete="new-password"
            helper="A senha deve ter no mínimo 8 caracteres"
            error={errors.password?.message}
            {...register("password")}
          />

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Cadastrando..." : "Cadastrar"}
          </Button>
        </form>

        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-sm text-gray-500">ou</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        <p className="text-center text-sm text-gray-500">Já tem uma conta?</p>
        <Button asChild variant="outline" className="mt-4 w-full">
          <Link to="/">
            <LogIn />
            Fazer login
          </Link>
        </Button>
      </Card>
    </div>
  );
}
