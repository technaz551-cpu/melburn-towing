export function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function serializeDoc(doc) {
  if (!doc) return null;
  const { _id, __v, ...rest } = doc;
  return { id: String(_id), ...rest };
}

export function buildNamePhoneSearch(nameField, search) {
  if (!search) return {};
  const pattern = escapeRegex(search.trim());
  if (!pattern) return {};
  return {
    $or: [
      { [nameField]: { $regex: pattern, $options: "i" } },
      { phone: { $regex: pattern, $options: "i" } },
    ],
  };
}