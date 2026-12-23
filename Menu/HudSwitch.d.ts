// AUTO-GENERATED - do not edit.
declare namespace MenuSDK {
	/**
	 * The menu's own switch drawn on a HUD card: a 28 by 18 dp pill in the theme's "SwitchOff" colour
	 * that the accent washes over as it turns on, and a 14 dp knob sliding from 2 dp to 12 dp in, both
	 * eased over the menu's fade. While the theme wears liquid glass it is the menu's glass switch
	 * instead, in the shape the theme picks: the wide one where the box has {@link CHudSwitch.FaceWidth}
	 * for it, else the round one. Keep one per switch: it holds `On`, `Lit` and where its easing stands.
	 * @example
	 * const toggle = new MenuSDK.CHudSwitch()
	 * toggle.On = enabled
	 * toggle.Lit = hovered
	 * const w = MenuSDK.hudW(MenuSDK.CHudSwitch.FaceWidth)
	 * toggle.Draw({ x, y, w, h: MenuSDK.hudH(MenuSDK.CHudSwitch.Height) }, hrtime())
	 * // on a left press that landed on the switch
	 * MenuSDK.CHudSwitch.Take(() => (enabled = !enabled))
	 */
	class CHudSwitch {
		/** Width of the plain pill and of the round glass one, in dp. */
		public static readonly Width = 28
		/** Height of the pill, in dp; {@link Draw} scales the switch to the height of its box. */
		public static readonly Height = 18
		/** Whether it is on; a change eases the knob across over the next draws. */
		public On: boolean
		/** Whether the knob wears a rim in the accent, the mark of a switch under the cursor. */
		public Lit: boolean
		/**
		 * Width of the switch the active theme draws, in dp: {@link Width}, or more for the wide glass
		 * one. Read it with the card's surface active, in whose theme the switch is drawn.
		 */
		public static get FaceWidth(): number
		/**
		 * Answers a left press that landed on a switch. The glass switch under the cursor is held as the
		 * menu's is: its knob is raised and goes by the cursor until the button is up, and `flip` runs
		 * then, for a click or for a knob dragged to the other side. Anywhere else, as on a plain switch,
		 * `flip` runs at once.
		 */
		public static Take(flip: () => void): void
		/** The left button is up: the switch held by {@link Take} settles. The menu calls it. */
		public static Release(): void
		/** Whether the point `x`, `y`, in px, is on the switch as last drawn in glass. */
		public Under(x: number, y: number): boolean
		/**
		 * The switch in `box`, in px, at `now`, in ms, as `On` and `Lit` have it - flipped since the
		 * last frame, it eases there.
		 */
		public Draw(box: Readonly<ScreenRect>, now: number): void
		/** Stands it at once where `On` says: its card came up, nothing to ease from. */
		public Place(): void
	}
	/**
	 * Joins the release of a switch held by {@link CHudSwitch.Take} to the host's mouse, ahead of every
	 * script's own listeners. The bootstrap calls it once the menu is up.
	 */
	function SetupHudSwitches(): void
}
