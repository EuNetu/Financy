import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@apollo/client/react";
import { LoaderCircle, LogOut, Mail, UserRound } from "lucide-react";
import { ME, type MeData } from "@/graphql/queries";
import {
  UPDATE_PROFILE,
  type UpdateProfileData,
  type UpdateProfileVariables,
} from "@/graphql/mutations";
import { useAuth } from "@/lib/auth";
import { getErrorMessage } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const profileSchema = z.object({
  name: z.string().trim().min(3, "Informe o seu nome completo."),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export function ProfilePage() {
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const { data, loading } = useQuery<MeData>(ME);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    values: data ? { name: data.me.name } : undefined,
    defaultValues: { name: "" },
  });

  const [updateProfile, { loading: saving }] = useMutation<
    UpdateProfileData,
    UpdateProfileVariables
  >(UPDATE_PROFILE, {
    onCompleted: () => toast.success("Perfil atualizado com sucesso!"),
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  if (loading && !data) {
    return (
      <div className="flex justify-center py-24">
        <LoaderCircle className="size-8 animate-spin text-brand-base" />
      </div>
    );
  }

  const me = data?.me;
  if (!me) {
    return null;
  }

  function onSubmit(values: ProfileFormValues) {
    void updateProfile({ variables: { input: { name: values.name } } });
  }

  function handleSignOut() {
    signOut();
    navigate("/");
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <Card className="p-8">
        <div className="flex flex-col items-center gap-3">
          <Avatar name={me.name} size="lg" />
          <div className="text-center">
            <h1 className="text-lg font-bold text-gray-800">{me.name}</h1>
            <p className="text-gray-500">{me.email}</p>
          </div>
        </div>

        <div className="my-6 h-px bg-gray-200" />

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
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
            icon={Mail}
            value={me.email}
            disabled
            helper="O e-mail não pode ser alterado"
          />
          <Button type="submit" disabled={saving} className="w-full">
            {saving ? "Salvando..." : "Salvar alterações"}
          </Button>
          <Button
            variant="outline"
            className="w-full text-danger hover:text-danger"
            onClick={handleSignOut}
          >
            <LogOut className="text-danger" />
            Sair da conta
          </Button>
        </form>
      </Card>
    </div>
  );
}
