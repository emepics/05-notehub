import type { Note, NoteDraft, NoteTag } from "../types/note";
export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}
export interface FetchNotesParams {
  page: number;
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
  search,
  tag,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const { data } = await api.get<FetchNotesResponse>("/notes", {
    params: { page, perPage: 12, search: search || undefined, tag },
  });
  return data;
}
function notePath(id: string) {
  return (token ? "/notes/" : "/notes?id=") + encodeURIComponent(id);
}
export async function fetchNoteById(id: string): Promise<Note> {
  const { data } = await api.get<Note>(notePath(id), {});
  return data;
}
export async function createNote(note: NoteDraft): Promise<Note> {
  return (await api.post<Note>("/notes", note)).data;
}
export async function deleteNote(id: string): Promise<Note> {
  return (await api.delete<Note>(notePath(id))).data;
}
