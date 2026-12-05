import { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { PhotoLightbox } from "./PhotoLightbox";

const photos = ["/a.jpg", "/b.jpg", "/c.jpg"];

function Harness() {
  const [open, setOpen] = useState(true);
  const [index, setIndex] = useState(0);
  return (
    <>
      <span data-testid="state">{open ? `open-${index}` : "closed"}</span>
      <PhotoLightbox
        photos={photos}
        index={index}
        open={open}
        title="Teste"
        onOpenChange={setOpen}
        onIndexChange={setIndex}
      />
    </>
  );
}

const state = () => screen.getByTestId("state").textContent;

describe("PhotoLightbox", () => {
  it("navega com botões e setas do teclado, com volta ao início", () => {
    render(<Harness />);
    expect(screen.getByText("1 / 3")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Próxima imagem"));
    expect(state()).toBe("open-1");
    fireEvent.keyDown(window, { key: "ArrowRight" });
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(state()).toBe("open-0");
    fireEvent.click(screen.getByLabelText("Imagem anterior"));
    expect(state()).toBe("open-2");
  });

  it("troca de foto ao deslizar o dedo para o lado", () => {
    render(<Harness />);
    const dialog = screen.getByRole("dialog");
    fireEvent.touchStart(dialog, {
      touches: [{ clientX: 300, clientY: 200 }],
      changedTouches: [{ clientX: 300, clientY: 200 }],
    });
    fireEvent.touchEnd(dialog, { touches: [], changedTouches: [{ clientX: 150, clientY: 210 }] });
    expect(state()).toBe("open-1");
    fireEvent.touchStart(dialog, {
      touches: [{ clientX: 100, clientY: 200 }],
      changedTouches: [{ clientX: 100, clientY: 200 }],
    });
    fireEvent.touchEnd(dialog, { touches: [], changedTouches: [{ clientX: 260, clientY: 205 }] });
    expect(state()).toBe("open-0");
  });

  it("fecha com o X e com Esc", () => {
    const { unmount } = render(<Harness />);
    fireEvent.click(screen.getByLabelText("Fechar tela cheia"));
    expect(state()).toBe("closed");
    unmount();
    render(<Harness />);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(state()).toBe("closed");
  });
});
