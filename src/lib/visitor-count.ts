/** Count a browser session once; dashboard reads never create a visit. */
export function visitorOperation(record: boolean, alreadyRecorded: boolean) {
  return record && !alreadyRecorded ? "record_visit" : "get_visit_count";
}
