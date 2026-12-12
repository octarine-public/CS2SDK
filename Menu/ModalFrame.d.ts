// AUTO-GENERATED - do not edit.
declare namespace MenuSDK {
	/**
	 * The two buttons a dialog ends with, at its right: Cancel in the danger tone, then Confirm in
	 * the accent, dimmed and deaf to clicks while `canConfirm` is false. Each label is localized,
	 * `"Cancel"` and `"Confirm"` when none is given, and each handler runs the frame after its click.
	 */
	function ModalActions(props: {
		cancelText?: string
		confirmText?: string
		canConfirm: boolean
		onCancel: () => void
		onConfirm: () => void
		style?: RmlStyle
	}): React.ReactElement
	/** Where a modal dialog stands: over the middle of the menu window, popped in once placed. */
	class ModalPlacement {
		/** The dialog's box, for its `ref`: what `Tick` centers and what pops in once it is placed. */
		public readonly box: {
			current: Nullable<HTMLElement>
		}
		/** Keeps the dialog centered over the menu window; ticked once per frame while it is up. */
		public Tick(): void
		/** Forgets the dialog, so the next one pops in again. */
		public Reset(): void
	}
	/**
	 * A modal dialog: the dimmed scrim over the whole screen, and on it the glass card that
	 * `placement` keeps over the menu window, blurring the menu behind it while it is up. A press on
	 * the scrim dismisses it; `onKey` answers a key pressed meanwhile and says whether it took it.
	 */
	function ModalFrame(props: {
		placement: ModalPlacement
		/** Width of what the dialog holds, inside its padding, in dp. */
		width: number
		onDismiss: () => void
		onKey?: (key: string) => boolean
		children?: React.ReactNode
	}): React.ReactElement
}
