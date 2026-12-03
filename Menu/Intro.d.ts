// AUTO-GENERATED - do not edit.
declare namespace MenuSDK {
	/**
	 * A part of the menu window the intro hides and then fades in, each after its own delay.
	 * `nav:<n>` is the rail row at index n, `toptab:<n>` the top tab at index n.
	 */
	type IntroTargetKey = "wordmark" | "search" | "collapse" | "controls" | "subpanel" | "topbar" | "topnav" | "content" | `nav:${number}` | `toptab:${number}`
	/**
	 * Registers the open window's frame and content veil that {@link ReplayIntro} plays over, or
	 * forgets them when `frame` is `undefined`.
	 */
	function SetIntroStage(frame: Nullable<HTMLElement>, veil: Nullable<(shown: number) => void>): void
	/** Plays the intro again over the open window. Does nothing while the window is closed. */
	function ReplayIntro(): void
	/**
	 * Registers `element` as the part of the window `key` names, or forgets the part when `element`
	 * is `undefined`. While an intro still covers the window, the element is hidden at once. A part
	 * is hidden and faded through its `filter`, which the intro owns until it ends: the part must not
	 * carry a filter of its own.
	 */
	function SetIntroTarget(key: IntroTargetKey, element: Nullable<HTMLElement>): void
	/**
	 * Whether the intro has played in this game session. A script reload keeps it once
	 * {@link RestoreIntro} has settled.
	 */
	function IntroPlayed(): boolean
	/**
	 * Settles once the menu knows whether this load opens the game session or reloads inside it. The
	 * first load stamps the session into the client's store; a reload finds the stamp and counts the
	 * intro as played, so it runs once per game session rather than once per script reload.
	 */
	function RestoreIntro(): Promise<void>
	/**
	 * Whether an intro is running: from {@link PlayIntro} until the last part has faded in or
	 * {@link AbortIntro} or {@link ResetIntro} ends it.
	 */
	function IntroActive(): boolean
	/**
	 * Whether an intro still covers the window: from {@link PlayIntro} until its logo has reached the
	 * corner and the parts of the window start to fade in.
	 */
	function IntroCovers(): boolean
	/**
	 * Calls `listener` every time an intro moves on: when it starts to cover the window, when it
	 * starts to show the window's parts, and when it ends. Answers the call that stops it.
	 *
	 * @example
	 * const stop = SubscribeIntro(() => banner.Set(IntroCovers() ? 0 : 1))
	 */
	function SubscribeIntro(listener: () => void): () => void
	/**
	 * Cancels a running intro and forgets every registered part, without showing what it hid.
	 * Whether the intro has played is kept.
	 */
	function ResetIntro(): void
	/**
	 * Ends a running intro on the spot: every element it hid is shown again and its curtain comes
	 * down for good. The window calls this the moment it starts closing mid-intro — a curtain that
	 * dies with the window would otherwise leave the reopened menu holding the hidden elements,
	 * with nothing left to reveal them.
	 */
	function AbortIntro(): void
	/**
	 * Plays the intro over `frame`: the window's content is veiled through `veil` so only its
	 * themed glass shows, the logo fades in there at four times its size in the theme's logo colors,
	 * then shrinks into the top-left corner before the veil lifts and the registered parts fade in.
	 * A logo that wears its festive hat fades in with it on, the hat settling into place.
	 * `veil` gets how much of the content shows, 0 to 1, and ends on 1. {@link TickIntro} moves it
	 * on. Does nothing while one is running.
	 */
	function PlayIntro(frame: HTMLElement, veil: (shown: number) => void): void
	/** Advances a running intro to `now`, read from `hrtime()`. Call it every frame. */
	function TickIntro(now: number): void
}
