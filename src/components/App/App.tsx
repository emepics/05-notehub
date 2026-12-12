import css from "./App.module.css";
import SearchBox from "../SearchBox/SearchBox";
import NoteList from "../NoteList/NoteList";
import Pagination from "../Pagination/Pagination";
import Modal from "../Modal/Modal";
import NoteForm from "../NoteForm/NoteForm";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchNotes } from "../../services/noteService";
export default function App() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const onSearch = useDebouncedCallback((value: string) => {
    setSearch(value.trim());
    setPage(1);
  }, 350);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["notes", page, search],
    queryFn: () => fetchNotes({ page, search }),
    placeholderData: keepPreviousData,
    retry: false,
  });
  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onSearch={onSearch} />
        {data && data.totalPages > 1 && (
          <Pagination
            page={page}
            totalPages={data.totalPages}
            onChange={setPage}
          />
        )}
        <button className={css.button} onClick={() => setOpen(true)}>
          Create note +
        </button>
      </header>
      {isLoading && <p>Loading, please wait...</p>}
      {isError && <p>Could not load notes.</p>}
      {data && data.notes.length > 0 && (
        <NoteList
          notes={data.notes}
          onPageEmpty={() => setPage((p) => Math.max(1, p - 1))}
        />
      )}
      {data && !data.notes.length && <p>No notes found.</p>}
      {open && (
        <Modal onClose={() => setOpen(false)}>
          <NoteForm onClose={() => setOpen(false)} />
        </Modal>
      )}
    </div>
  );
}
