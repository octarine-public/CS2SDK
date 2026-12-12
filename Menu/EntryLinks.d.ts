// AUTO-GENERATED - do not edit.
declare namespace MenuSDK {
	/**
	 * The menu entry `path` names: the names from the tab down, as the menu stores them or in its
	 * language, joined by `>` or `/`, whatever their case. The whole path, or the only entry whose
	 * path ends with it; `undefined` for a path that names none, or more than one. A script shows
	 * the entry with `RevealEntry`.
	 * @example
	 * const entry = MenuSDK.EntryByPath("Settings > Humanizer")
	 * if (entry !== undefined) {
	 * 	MenuSDK.RevealEntry(entry)
	 * }
	 */
	function EntryByPath(path: string): Nullable<Entry>
}
