// AUTO-GENERATED - do not edit.
declare namespace MenuSDK {
	/**
	 * Landmark a tour step can highlight: the section rail, the search pill, the
	 * quick buttons or the whole content column. Exactly one carrier per key is
	 * mounted in either window layout.
	 */
	type TourAnchorKey = "rail" | "search" | "controls" | "page"
	/**
	 * Registers the live element a tour step measures its spotlight against.
	 * Pass the element from a ref callback and undefined on unmount.
	 *
	 * @example
	 * <div ref={element => SetTourAnchor("rail", element ?? undefined)} />
	 */
	function SetTourAnchor(key: TourAnchorKey, element: Nullable<HTMLElement>): void
	/**
	 * What a step asks the user to do, on a line of its own in the card. While the step shows, the part
	 * of the menu it points at takes clicks as it does without the tour; the rest of it stays shut.
	 */
	interface TourTask {
		/** The ask in a few words, in English and shown translated: `"Open any section"`. */
		readonly text: string
		/**
		 * Called as the step is shown. What it returns is asked every frame until it answers `true`:
		 * the line is then ticked off and the tour goes on by itself, once what the user opened over
		 * it is closed.
		 */
		readonly watch: () => () => boolean
		/** Leaves going on to the user even with the task done, for one they may want to repeat. */
		readonly stay?: boolean
	}
	/** A second button on a step's card, which closes the tour and does something of its own. */
	interface TourAction {
		/** The button's text, in English and shown translated. */
		readonly label: string
		/** Runs once the tour is closed. */
		readonly run: () => void
		/** Asked as the card is drawn: `false` leaves the button out. */
		readonly available?: () => boolean
	}
	/**
	 * One step of a tour: what its card says and what it points at, which is a landmark of the window
	 * (`target`), a row of the menu (`row`), a place on the screen (`spot`) or nothing, its card then
	 * standing in the middle of the window. The texts are English and shown translated.
	 */
	interface TourStep {
		/** Names the step among the steps of its tour. */
		readonly id: string
		/** The card's heading. */
		readonly title: string
		/** The card's body under its heading. */
		readonly text: string
		/** A dimmer line under the text: a shortcut, a tip. */
		readonly note?: string
		/** The landmark of the window the dim is cut out around. */
		readonly target?: TourAnchorKey
		/**
		 * The row of the menu the dim is cut out around. The step opens the row's page and scrolls
		 * to it first; a row not shown leaves the card in the middle of the window.
		 */
		readonly row?: () => Nullable<{
			readonly entry: Entry
		}>
		/**
		 * A place on the screen in px, asked every frame: a ring in the accent stands round it and
		 * the window stays dimmed whole. For what a script draws beside the window - a panel of its
		 * own, a part of one.
		 */
		readonly spot?: () => Nullable<ScreenRect>
		/**
		 * What the user can try on the step; "Next" goes on without it. A step without one shows the
		 * menu and lets no click through to it.
		 */
		readonly task?: TourTask
		/** A button beside the main one. */
		readonly action?: TourAction
		/** The word on the card's main button in place of "Next". */
		readonly nextLabel?: string
		/** Runs as the step is shown, forwards or backwards. */
		readonly navigate?: () => void
		/** Asked once as the tour opens: `false` leaves the step out. */
		readonly available?: () => boolean
	}
	/**
	 * A tour of a script's own, opened with {@link OpenTour}: the look and the keys of the menu's
	 * tour over the script's steps.
	 */
	interface TourScript {
		/** The steps in the order the tour walks them. */
		readonly steps: readonly TourStep[]
		/**
		 * How much room, in screen px, the window leaves free at its right as it slides to the
		 * middle of the screen: the width of what the tour shows there.
		 */
		readonly room?: number
		/**
		 * The box, in screen px, of what the tour shows beside the window. The card of a step with a
		 * `spot` stands beside this box, level with the spot, and so never covers it.
		 */
		readonly stage?: () => Nullable<ScreenRect>
		/** Runs once the tour is closed: finished, skipped, or the menu closed under it. */
		readonly onClose?: () => void
	}
	/**
	 * Drives the open tour once per menu frame: remeasures the highlighted
	 * element so the spotlight holds onto it through animations, layouts and
	 * resizes, and keeps the step card beside the cutout. While the tour is
	 * closed it opens the tour by itself on the first launch, once the intro
	 * has finished and outside a match, at the step the menu was closed on.
	 */
	function TickTour(now: number): void
	/**
	 * Opens the step-by-step menu tour: the window slides to the middle of the screen and dims, and a
	 * card beside a cutout explains each step's live element, reached through the menu's own
	 * navigation. With `tour`, a script's own tour is walked in the same look and keys. The window
	 * slides back once the tour closes, unless the user has moved it. Nothing opens while a tour is
	 * showing or the window is closed.
	 *
	 * @example
	 * MenuSDK.OpenTour({
	 * 	steps: [
	 * 		{ id: "hello", title: "My script", text: "A minute on how it is set up." },
	 * 		{ id: "state", title: "Turn it on", text: "The switch is here.", row: () => state },
	 * 		{ id: "panel", title: "The panel", text: "Drag it anywhere.", spot: () => panelBox }
	 * 	]
	 * })
	 */
	function OpenTour(tour?: TourScript): void
	/**
	 * Closes the tour and slides the window back to where it stood. The menu's own tour is
	 * remembered as shown; a script's runs its {@link TourScript.onClose}.
	 */
	function CloseTour(): void
	/**
	 * Whether a tour is showing, the menu's own or a script's, from {@link OpenTour} until it is closed.
	 */
	function IsTourOpen(): boolean
	/**
	 * Registers the tour's localization strings and the Settings → Assistant
	 * page holding the launch button.
	 */
	function SetupTourMenu(): void
}
