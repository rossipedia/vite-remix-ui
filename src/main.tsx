import { createRoot, on, type Handle } from "remix/ui";

function Counter(handle: Handle) {
  let count = 0;

  return () => (
    <button
      mix={[
        on("click", () => {
          count++;
          handle.update();
        }),
      ]}
    >
      Count: <span>{count}</span>
    </button>
  );
}

createRoot(document.getElementById('app')!).render(<Counter />);