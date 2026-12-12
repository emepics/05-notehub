import type { Note, NoteDraft, NoteTag } from "../types/note";
export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}
export interface FetchNotesParams {
  page: number;
  perPage?: number;
  search?: string;
  tag?: NoteTag;
}
import axios from "axios";
const token = import.meta.env.VITE_NOTEHUB_TOKEN;
const api = axios.create({
  baseURL: token ? "https://notehub-public.goit.study/api" : "/api",
  headers: token ? { Authorization: "Bearer " + token } : {},
});
export async function fetchNotes({
  page,
  perPage = 12,
  search,
  tag,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const { data } = await api.get<FetchNotesResponse>("/notes", {
    params: { page, perPage, search: search || undefined, tag },
  });
  return data;
}
export async function createNote(note: NoteDraft): Promise<Note> {
  return (await api.post<Note>("/notes", note)).data;
}
export async function deleteNote(id: string): Promise<Note> {
  return (await api.delete<Note>(`/notes/${encodeURIComponent(id)}`)).data;
}
