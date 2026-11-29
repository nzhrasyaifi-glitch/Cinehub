
import { useEffect, useState, type FormEvent } from "react";
import type { MovieNote } from "../types/movie";

const STORAGE_KEY = "cinehub-notes";

export default function Notes() {
  const [notes, setNotes] = useState<MovieNote[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );
    } catch {
      return [];
    }
  });

  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState({
    title: "",
    note: ""
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors = {
      title: title.trim() ? "" : "Judul film wajib diisi.",
      note: note.trim() ? "" : "Catatan film wajib diisi."
    };

    setErrors(newErrors);

    if (newErrors.title || newErrors.note) {
      return;
    }

    const newNote: MovieNote = {
      id: crypto.randomUUID(),
      title: title.trim(),
      note: note.trim(),
      createdAt: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    };

    setNotes((current) => [newNote, ...current]);
    setTitle("");
    setNote("");
    setErrors({ title: "", note: "" });
  }

  function deleteNote(id: string) {
    if (window.confirm("Yakin ingin menghapus catatan ini?")) {
      setNotes((current) =>
        current.filter((item) => item.id !== id)
      );
    }
  }

  return (
    <section className="section notes-page">
      <div className="page-heading">
        <span className="eyebrow">PERSONAL JOURNAL</span>
        <h1>Catatan Film</h1>
        <p>
          Simpan kesan, ulasan, atau daftar film yang ingin kamu tonton.
        </p>
      </div>

      <form className="note-form" onSubmit={handleSubmit}>
        <h2>Buat Catatan Baru</h2>

        <label htmlFor="note-title">Judul film</label>
        <input
          id="note-title"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            if (event.target.value.trim()) {
              setErrors((current) => ({
                ...current,
                title: ""
              }));
            }
          }}
          placeholder="Contoh: Interstellar"
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? "title-error" : undefined}
        />
        {errors.title && (
          <p className="form-error" id="title-error">
            {errors.title}
          </p>
        )}

        <label htmlFor="note-content">Catatan</label>
        <textarea
          id="note-content"
          value={note}
          onChange={(event) => {
            setNote(event.target.value);
            if (event.target.value.trim()) {
              setErrors((current) => ({
                ...current,
                note: ""
              }));
            }
          }}
          placeholder="Tulis kesan atau ulasan film..."
          rows={5}
          aria-invalid={Boolean(errors.note)}
          aria-describedby={errors.note ? "note-error" : undefined}
        />
        {errors.note && (
          <p className="form-error" id="note-error">
            {errors.note}
          </p>
        )}

        <button className="button gold" type="submit">
          Simpan Catatan
        </button>
      </form>

      <div className="notes-list">
        <div className="section-heading">
          <h2>Catatan Saya</h2>
          <span>{notes.length} catatan</span>
        </div>

        {notes.length === 0 ? (
          <div className="empty-notes">
            Belum ada catatan. Tulis catatan film pertamamu!
          </div>
        ) : (
          notes.map((item) => (
            <article className="note-card" key={item.id}>
              <div>
                <h3>{item.title}</h3>
                <span className="note-date">{item.createdAt}</span>
                <p>{item.note}</p>
              </div>

              <button
                className="delete-button"
                onClick={() => deleteNote(item.id)}
                type="button"
              >
                Hapus
              </button>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
