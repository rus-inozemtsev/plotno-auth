/**
 * @see https://react-hook-form.com/docs/useform#resolver
 * @see https://github.com/react-hook-form/resolvers#typebox
 */
import { typeboxResolver } from "@hookform/resolvers/typebox";
import type { FieldError, Resolver } from "react-hook-form";
import type { Static, StaticDecode, TObject } from "typebox";
import { errorCode } from "./error-code";

/** Empty set of the types that a schema refers to by name. */
type NoReferences = Record<never, never>;

/** Resolver for the values that a schema describes. */
type SchemaResolver<Schema extends TObject> = Resolver<
  Static<Schema, NoReferences>,
  unknown,
  StaticDecode<Schema, NoReferences>
>;

/** Checks whether a value is an object or a list. */
function isTree(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** Checks whether a node of an error tree is the error of one field. */
function isFieldError(node: object): node is FieldError {
  return "type" in node && typeof node.type === "string";
}

/**
 * Replaces the schema keywords in an error tree with error codes.
 *
 * - visits the fields of nested objects and lists
 * - keeps the reference to the element of each field
 * - leaves out the text of the schema library
 */
function withCodes(node: unknown, value: unknown): unknown {
  if (!isTree(node)) {
    return node;
  }
  if (isFieldError(node)) {
    return { type: errorCode(node.type, value), ref: node.ref };
  }
  const fields = isTree(value) ? value : {};
  if (Array.isArray(node)) {
    return node.map((item, index) => withCodes(item, fields[index]));
  }
  return Object.fromEntries(
    Object.entries(node).map(([name, child]) => [
      name,
      withCodes(child, fields[name]),
    ]),
  );
}

/**
 * Creates a resolver that checks a form by a schema.
 *
 * - returns the decoded values if the schema accepts them
 * - otherwise returns an error for every field that is not accepted, with an
 *   `ErrorCode` as its type
 */
export function schemaResolver<Schema extends TObject>(
  schema: Schema,
): SchemaResolver<Schema> {
  const resolve: SchemaResolver<Schema> = typeboxResolver(schema);
  return async (values, context, options) => {
    const result = await resolve(values, context, options);
    return {
      ...result,
      errors: withCodes(result.errors, values),
    } as typeof result;
  };
}
