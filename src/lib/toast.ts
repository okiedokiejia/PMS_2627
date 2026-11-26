// Avisos flutuantes que aparecem no fundo do ecrã em qualquer página
export type ToastType = "success" | "error" | "info";

export type ToastMessage = {
  title: string;
  message?: string;
  type: ToastType;
  duration: number;
};

type Listener = (toast: ToastMessage) => void;

const listeners = new Set<Listener>();

// Mostrar um aviso (por omissão fica visível 4 segundos)
export function showToast(
  title: string,
  message?: string,
  type: ToastType = "success",
  duration = 4000,
) {
  listeners.forEach((listener) =>
    listener({ title, message, type, duration }),
  );
}

// Usado pelo componente Toast
export function subscribeToToast(listener: Listener) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}
