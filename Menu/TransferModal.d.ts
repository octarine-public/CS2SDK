// AUTO-GENERATED - do not edit.
declare namespace MenuSDK {
	/** One thing {@link CTransferModal} offers: something to take from, or someone who gets it. */
	interface ITransferItem {
		/** What {@link ITransferChoice} names it by. */
		readonly id: string
		/** Its name; localized. */
		readonly label: string
		/** Path of its picture. */
		readonly icon: string
	}
	/** A row of the dialog's left list: what the user may take from. */
	interface ITransferSource extends ITransferItem {
		/** The line under its name, shown as given. */
		readonly detail?: string
		/** A small tag after its name; localized. */
		readonly tag?: string
		/** Paths of the pictures shown under the list while it is the one chosen, 16 at most. */
		readonly preview?: readonly string[]
		/** The line under those pictures, shown as given; it wraps to two lines. */
		readonly note?: string
	}
	/** A tile of the dialog's right grid: who may get what is taken. */
	interface ITransferTarget extends ITransferItem {
		/** Wears a dot: it holds something of its own, which a transfer to it replaces. */
		readonly marked?: boolean
	}
	/** A run of tiles in the dialog's grid, set apart by a bar of its own colour. */
	interface ITransferGroup {
		/** Colour of the bar, in place of the theme's accent. */
		readonly accent?: string
		/**
		 * Its name; localized. A group with one gets a chip after the "all" chip that ticks all its
		 * tiles, or unticks them while every one is ticked; its tooltip names it.
		 */
		readonly label?: string
		/** Picture of the group's chip, which shows it in place of the name. */
		readonly icon?: string
		/** The tiles, in the order shown. */
		readonly targets: readonly ITransferTarget[]
	}
	/** What the user settled on in {@link CTransferModal}. */
	interface ITransferChoice {
		/** `id` of the source taken from. */
		readonly source: string
		/** `id` of each target ticked, the source never among them; empty with {@link all}. */
		readonly targets: readonly string[]
		/** Whether everyone gets it, by the dialog's "all" chip. */
		readonly all: boolean
		/** `id` of each part ticked, in the order the dialog lists them; empty without parts. */
		readonly parts: readonly string[]
	}
	/** What {@link CTransferModal.Show} puts in the dialog. A text is localized unless said otherwise. */
	interface ITransferModalOptions {
		/** The line in bold at the top. */
		readonly title: string
		/** Caption over the list of sources. */
		readonly sourcesTitle: string
		/** Caption over the grid of targets. */
		readonly targetsTitle: string
		/** What may be taken from, in the order listed. An empty list opens no dialog. */
		readonly sources: readonly ITransferSource[]
		/** Who may get it. A target with the `id` of the chosen source is greyed out. */
		readonly groups: readonly ITransferGroup[]
		/** `id` of the source chosen at first; the first one otherwise. */
		readonly source?: string
		/**
		 * A target ticked at first, with a chip of this `label` that ticks it alone; none while it
		 * is the chosen source.
		 */
		readonly only?: {
			readonly id: string
			readonly label: string
		}
		/** Label of the chip that gives it to everyone. */
		readonly allLabel: string
		/** Label of the chip that unticks every target. */
		readonly clearLabel: string
		/** The line under the grid that says what a target's dot means. */
		readonly markedHint?: string
		/** Caption before the parts. */
		readonly partsTitle?: string
		/** Parts of the source the user ticks, all ticked at first; a transfer needs at least one. */
		readonly parts?: readonly {
			readonly id: string
			readonly label: string
		}[]
		/** Label of the confirm button, `"Confirm"` by default. */
		readonly confirmText?: string
		/**
		 * The line beside the buttons for what is chosen now and a warning under it, both shown as
		 * given. Runs as the choice changes.
		 */
		readonly describe?: (choice: ITransferChoice) => {
			readonly text: string
			readonly warning?: string
		}
		/** Runs when the dialog is confirmed: a target or everyone chosen, and a part where it has parts. */
		readonly onConfirm: (choice: ITransferChoice) => void
		/** Runs when the dialog closes any other way: Cancel, Escape or a click outside it. */
		readonly onCancel?: () => void
	}
	/**
	 * The menu's transfer dialog: a list to take from on the left, a grid of who gets it on the
	 * right, the parts taken under them, and a line that says what a confirm will do.
	 */
	interface CTransferModal {
		/** Whether the dialog is on the screen; it comes up the frame after {@link Show}. */
		get IsOpen(): boolean
		/** Keeps the dialog centered over the menu window; ticked once per frame while the menu runs. */
		Tick(): void
		/**
		 * Opens the dialog with `options` on the next frame; a call while one is open or opening, or
		 * with no sources, is ignored. Escape cancels it, and Enter confirms it once someone is
		 * chosen to get a part.
		 */
		Show(options: ITransferModalOptions): void
		/** Closes the dialog as Cancel does, running `onCancel`; nothing happens while none is open. */
		Dismiss(): void
	}
	/**
	 * The menu's transfer dialog.
	 * @example
	 * MenuSDK.TransferModal.Show({
	 * 	title: "Copy settings",
	 * 	sourcesTitle: "From",
	 * 	targetsTitle: "To",
	 * 	sources: [{ id: "a", label: "Profile A", icon: "menu/ui/copy.svg" }],
	 * 	groups: [{ targets: [{ id: "b", label: "Profile B", icon: "menu/ui/copy.svg" }] }],
	 * 	allLabel: "Everyone",
	 * 	clearLabel: "Clear",
	 * 	onConfirm: choice => copy(choice.source, choice.targets, choice.all)
	 * })
	 */
	const TransferModal: CTransferModal
}
