/**
 * @see https://bun.com/docs/test/writing
 * @see https://react-hook-form.com/docs/createFormControl
 */
import { expect, test } from "bun:test";
import { createFormControl, get } from "react-hook-form";
import Type, { type Static, type TObject } from "typebox";
import { schemaResolver } from "./schema-resolver";

const account = Type.Object({
  name: Type.String({ pattern: "\\S", maxLength: 10 }),
  email: Type.String({ format: "email" }),
  password: Type.String({ minLength: 8 }),
});

/**
 * Submits a form that is checked by a schema.
 *
 * - fills the form with the given values
 * - returns the accepted values, or the errors of the form
 */
async function submit<Schema extends TObject>(
  schema: Schema,
  values: Static<Schema>,
) {
  const { handleSubmit } = createFormControl({
    resolver: schemaResolver(schema),
    values,
  });
  let accepted: unknown;
  let errors: object = {};
  await handleSubmit(
    (data) => {
      accepted = data;
    },
    (rejected) => {
      errors = rejected;
    },
  )();
  return { accepted, errors };
}

test("passes the accepted values to the form", async () => {
  const values = {
    name: "Anna",
    email: "anna@example.com",
    password: "12345678",
  };
  const { accepted, errors } = await submit(account, values);
  expect(accepted).toEqual(values);
  expect(errors).toEqual({});
});

test("reports every field that is not accepted at once", async () => {
  const { accepted, errors } = await submit(account, {
    name: "   ",
    email: "anna",
    password: "123",
  });
  expect(accepted).toBeUndefined();
  expect(get(errors, "name.type")).toBe("required");
  expect(get(errors, "email.type")).toBe("invalid");
  expect(get(errors, "password.type")).toBe("tooShort");
});

test("reports empty fields as required", async () => {
  const { errors } = await submit(account, {
    name: "",
    email: "",
    password: "",
  });
  expect(get(errors, "name.type")).toBe("required");
  expect(get(errors, "email.type")).toBe("required");
  expect(get(errors, "password.type")).toBe("required");
});

test("leaves out the text of the schema library", async () => {
  const { errors } = await submit(account, {
    name: "Anna",
    email: "anna",
    password: "12345678",
  });
  expect(get(errors, "email.message")).toBeUndefined();
});

test("reports the fields of nested objects and lists", async () => {
  const schema = Type.Object({
    type: Type.Object({ title: Type.String({ minLength: 1 }) }),
    links: Type.Array(Type.String({ format: "email" })),
  });
  const { errors } = await submit(schema, {
    type: { title: "" },
    links: ["anna@example.com", "anna"],
  });
  expect(get(errors, "type.title.type")).toBe("required");
  expect(get(errors, "links.0")).toBeUndefined();
  expect(get(errors, "links.1.type")).toBe("invalid");
});

test("returns the decoded values", async () => {
  const schema = Type.Object({
    name: Type.Decode(Type.String({ pattern: "\\S" }), (name) => name.trim()),
  });
  const { accepted } = await submit(schema, { name: " Anna " });
  expect(accepted).toEqual({ name: "Anna" });
});
