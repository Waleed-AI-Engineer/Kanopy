export default function LoginLayout({ children }: LayoutProps<"/login">) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-4 py-12">
      <p className="text-2xl font-extrabold text-leaf">Kanopy</p>
      {children}
    </main>
  );
}
