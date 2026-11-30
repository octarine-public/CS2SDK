// AUTO-GENERATED - do not edit.
declare namespace MenuSDK {
	/** The saved rows of a card that can currently be reset. */
	function ResettableCardRows(rows: readonly Entry[]): Entry[]
	/**
	 * One card on a page: a section of the page with its own header, and with `page` the card that
	 * carries what the page itself declares, above its sections. That one is titled General and folds
	 * on a state of its own - the node's own is what says which page is open - and it leaves the
	 * header control alone, the page wearing that in the top bar.
	 */
	/** A menu section; `rows` and `title` display a separate group without moving its entries. */
	function SectionCard(props: {
		node: NodeEntry
		page?: boolean
		rows?: Entry[]
		title?: string
		/** Removes the spacing after the final section. */
		last?: boolean
	}): React.ReactElement
	/**
	 * The menu window as a React component, the one `MountMenu` renders. Nothing is built until the
	 * window first opens; from then on closing hides the window instead of unmounting it, and a
	 * hidden window ignores store and window changes until it opens again. Outside panic mode it
	 * unmounts while the menu has no visible tab.
	 */
	function MenuWindow(): React.ReactElement | null
}
