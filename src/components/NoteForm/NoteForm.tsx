import css from "./NoteForm.module.css";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { tags, type NoteDraft } from "../../types/note";
import { createNote } from "../../services/noteService";
interface NoteFormProps {
  onClose: () => void;
}
const initialValues: NoteDraft = { title: "", content: "", tag: "Todo" };
const schema = Yup.object({
  title: Yup.string().trim().min(3).max(50).required(),
  content: Yup.string().max(500),
  tag: Yup.string().oneOf(tags).required(),
});
export default function NoteForm({ onClose }: NoteFormProps) {
  const client = useQueryClient();
  const save = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ["notes"] });
      onClose();
    },
  });
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={schema}
      onSubmit={(values) =>
        save.mutate({ ...values, title: values.title.trim() })
      }
    >
      <Form className={css.form}>
        <div className={css.formGroup}>
          <label htmlFor="title">Title</label>
          <Field id="title" type="text" name="title" className={css.input} />
          <ErrorMessage component="span" name="title" className={css.error} />
        </div>
        <div className={css.formGroup}>
          <label htmlFor="content">Content</label>
          <Field
            as="textarea"
            id="content"
            name="content"
            rows={8}
            className={css.textarea}
          />
          <ErrorMessage component="span" name="content" className={css.error} />
        </div>
        <div className={css.formGroup}>
          <label htmlFor="tag">Tag</label>
          <Field as="select" id="tag" name="tag" className={css.select}>
            <option value="Todo">Todo</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Meeting">Meeting</option>
            <option value="Shopping">Shopping</option>
          </Field>
          <ErrorMessage component="span" name="tag" className={css.error} />
        </div>
        <div className={css.actions}>
          <button type="button" onClick={onClose} className={css.cancelButton}>
            Cancel
          </button>
          <button
            type="submit"
            className={css.submitButton}
            disabled={save.isPending}
          >
            Create note
          </button>
        </div>
        {save.isError && <p role="alert">Could not save note.</p>}
      </Form>
    </Formik>
  );
}
