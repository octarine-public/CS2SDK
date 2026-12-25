// AUTO-GENERATED - do not edit.
declare namespace MenuSDK {
	/**
	 * Runs `build` and returns what it returns. The rows it adds count as made for this player alone:
	 * use it for rows added only when needed, such as a page's content on its first opening.
	 * @example
	 * if (page.IsOpen && !this.isBuilt) {
	 * 	this.isBuilt = true
	 * 	MenuSDK.BuildOnDemand(() => page.AddToggle("Glow", true))
	 * }
	 */
	function BuildOnDemand<T>(build: () => T): T
}
