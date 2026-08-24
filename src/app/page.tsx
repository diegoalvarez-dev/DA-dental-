import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-foreground">
          DA | Dental
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Entorno de desarrollo configurado — Next.js, TypeScript, Tailwind
          CSS y shadcn/ui
        </p>
      </div>

      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Verificación del entorno</CardTitle>
          <CardDescription>
            Si ves esta tarjeta con estos colores, el proyecto quedó
            correctamente configurado.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex gap-2">
          <Button>Botón primario</Button>
          <Button variant="outline">Botón secundario</Button>
        </CardContent>
      </Card>
    </main>
  );
}
