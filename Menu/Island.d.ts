// AUTO-GENERATED - do not edit.
declare namespace MenuSDK {
	/** What one activity shows on the {@link Island}; `title` is all it needs. */
	interface IIslandContent {
		/** The line the activity is read by. */
		readonly title: string
		/** A quieter run after the title, such as the name of what the activity works on. */
		readonly detail?: string
		/** The reading at the right end, such as a running time. A ticking number keeps one width. */
		readonly value?: string
		/** Image at the left end. A vector glyph wears `color`; without one a dot stands there. */
		readonly icon?: string
		/** Colour of the glyph, the ring and the value. The theme's accent when omitted. */
		readonly color?: Color
		/** How far along the activity is, 0 to 1, drawn as a ring round the glyph; no ring without it. */
		readonly progress?: number
	}
	/**
	 * One place on the screen for what is going on now: a recording, a playback, a countdown. Each
	 * activity is a pill named by its key, and the pills stand under one another. The user places the
	 * island, and turns it on or off, under Settings > Island.
	 */
	interface IIsland {
		/**
		 * Puts up the activity `key`, or changes what it shows, and keeps it until
		 * {@link IIsland.Hide}. Calling it every frame with the current reading is fine.
		 *
		 * @example
		 * MenuSDK.Island.Show("my-recorder", {
		 * 	title: "Recording",
		 * 	value: `${seconds.toFixed(1)} s`,
		 * 	color: Color.Red
		 * })
		 */
		Show(key: string, content: IIslandContent): void
		/**
		 * Shows `content` as the activity `key` for `seconds`, 2.5 by default, and takes it away. The
		 * outcome of an activity goes under that activity's own key, which its pill then turns into.
		 */
		Flash(key: string, content: IIslandContent, seconds?: number): void
		/** Takes the activity `key` away. Nothing happens when there is none. */
		Hide(key: string): void
	}
	/** The island every script shares, for what is going on right now. */
	const Island: IIsland
}
