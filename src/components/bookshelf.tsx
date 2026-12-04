import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { books, type Book } from "@/data/books";

export function Bookshelf() {
  const [current, setCurrent] = useState<Book | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let active = false;
    let startX = 0;
    let startLeft = 0;
    let moved = false;

    const down = (event: PointerEvent) => {
      if (event.pointerType === "touch" || event.button !== 0) return;
      active = true;
      moved = false;
      startX = event.clientX;
      startLeft = el.scrollLeft;
    };

    const move = (event: PointerEvent) => {
      if (!active) return;
      const dx = event.clientX - startX;
      if (Math.abs(dx) > 6) {
        moved = true;
        el.classList.add("is-dragging");
      }
      if (moved) el.scrollLeft = startLeft - dx;
    };

    const up = () => {
      if (!active) return;
      active = false;
      dragged.current = moved;
      el.classList.remove("is-dragging");
      window.setTimeout(() => {
        dragged.current = false;
      }, 0);
    };

    const wheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      el.scrollLeft += event.deltaY;
      event.preventDefault();
    };

    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      el.removeEventListener("wheel", wheel);
    };
  }, []);

  const openBook = (book: Book) => {
    if (dragged.current) return;
    setCurrent(book);
  };

  const standing = books.filter((book) => !book.flat);
  const flat = books.find((book) => book.flat);

  return (
    <div className="room">
      <header className="mast">
        <h1>The Shelf</h1>
        <p>Tap a book</p>
      </header>

      <div className="scroller" ref={scrollerRef}>
        <div className="track">
          <div className="glass" aria-hidden="true" />
          <div className="plank" aria-hidden="true" />
          <div className="lip" aria-hidden="true" />

          {standing.map((book, index) => (
            <div className="slot" key={book.id}>
              <button
                type="button"
                className={`book stand-${book.stand}`}
                aria-label={`${book.title}. ${book.authors}`}
                onClick={() => openBook(book)}
              >
                <span className={`face pages-${book.pages}`}>
                  <img src={`/covers/${book.id}.jpg`} alt="" draggable={false} />
                  <span className="pageblock" aria-hidden="true" />
                </span>
              </button>
              <span className="reflect" aria-hidden="true">
                <img src={`/covers/${book.id}.jpg`} alt="" draggable={false} />
              </span>
              {index === 12 && flat ? (
                <span className="flat-anchor">
                  <button
                    type="button"
                    className="flat"
                    aria-label={`${flat.title}. ${flat.authors}`}
                    onClick={() => openBook(flat)}
                  >
                    <img src={`/covers/${flat.id}.jpg`} alt="" draggable={false} />
                  </button>
                </span>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <Dialog.Root
        open={current !== null}
        onOpenChange={(open) => {
          if (!open) setCurrent(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="overlay" />
          {current ? (
            <Dialog.Content className="popup">
              <img src={`/covers/${current.id}.jpg`} alt="" />
              <Dialog.Title className="popup-title">{current.title}</Dialog.Title>
              <Dialog.Description className="popup-author">
                {current.authors}
              </Dialog.Description>
              <Dialog.Close className="popup-close" aria-label="Close">
                <X aria-hidden="true" />
              </Dialog.Close>
            </Dialog.Content>
          ) : null}
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
