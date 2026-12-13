/**
 * The tooling tower's save as a load should take it: without the
 * `milestonesChecked` mark the engine writes on every save (engine 1.70.0).
 * A harness edit (a bare placement, a star or state write) skips the
 * milestone check, so its load must adopt the milestones the edited tower
 * already meets, as it did before the mark: with the mark kept, the engine
 * would announce every one of them in the Bulletin at the day's end.
 */
export function withMilestonesUnchecked(text: string): string {
  if (!text.includes('"milestonesChecked"')) return text;
  const save = JSON.parse(text) as { milestonesChecked?: unknown };
  delete save.milestonesChecked;
  return JSON.stringify(save);
}
