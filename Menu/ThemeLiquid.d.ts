// AUTO-GENERATED - do not edit.
declare namespace MenuSDK {
	/**
	 * How liquid glass is drawn: the material that bends what stands behind a surface at its edge,
	 * in place of the plain blur. A theme wears it while `IThemeSeeds.Liquid` is set.
	 */
	interface IThemeLiquid {
		/** How much of the theme's background color lies over the glass, 0 to 1. */
		tint: number
		/** How strongly the picture behind is blurred, in dp. */
		blur: number
		/** How far the edge bends the picture, 1 being the designed bend and 0 none. */
		refraction: number
		/** How far from its edge a surface bends the picture, in dp. */
		edge: number
		/** How bright the light along the edge is, 0 to 1. */
		light: number
		/** The saturation of the picture behind, 1 leaving it as it is. */
		saturation: number
		/** How far the picture behind is toned down for the text over it, 0 to 1. */
		dimming: number
		/** The shape of the switches. Omitted means {@link ELiquidSwitch.Wide}. */
		switches?: ELiquidSwitch
	}
	/** The shapes a switch takes under liquid glass, in the order the picker lists them. */
	const enum ELiquidSwitch {
		/** A wide knob that swells into a glass drop as it is held or crosses over. */
		Wide = 0,
		/** The menu's own round knob and track, the knob swelling the same way. */
		Round = 1,
		/** The switch of a theme without liquid glass. */
		Plain = 2
	}
	/** Display names of {@link ELiquidSwitch}, indexed by it. */
	const LiquidSwitchNames: readonly string[]
	/** The values of {@link IThemeLiquid} the material is made of, each a number of its own range. */
	type LiquidKey = Exclude<keyof IThemeLiquid, "switches">
	/** The ready-made looks of liquid glass, in the order the picker lists them. */
	const enum ELiquidStyle {
		/** The designed look: a light tint over a soft blur. */
		Regular = 0,
		/** Nearly bare glass, the picture behind sharp enough to follow. */
		Transparent = 1,
		/** A heavy blur under a denser tint, for text over a busy picture. */
		Frosted = 2,
		/** Values set by hand. */
		Custom = 3
	}
	/** Display names of {@link ELiquidStyle}, indexed by it. */
	const LiquidStyleNames: readonly string[]
	/** The values of each ready-made look, indexed by {@link ELiquidStyle}. */
	const LiquidStyles: readonly Readonly<IThemeLiquid>[]
	/** The look liquid glass has until its values are set, {@link ELiquidStyle.Regular}. */
	const DefaultLiquid: Readonly<IThemeLiquid>
	/** The range each value of {@link IThemeLiquid} is held to. */
	const LiquidRange: {
		/** From bare glass to nearly the solid background. */
		readonly tint: readonly [0, 0.9]
		/** From a hint of blur to 40dp. */
		readonly blur: readonly [1, 40]
		/** From no bend to twice the designed one. */
		readonly refraction: readonly [0, 2]
		/** From 4dp to 48dp. */
		readonly edge: readonly [4, 48]
		/** From none to the brightest. */
		readonly light: readonly [0, 1]
		/** From grey to twice the picture's own. */
		readonly saturation: readonly [0, 2]
		/** From untouched to as far from the text as the glass goes. */
		readonly dimming: readonly [0, 1]
	}
	/** The names of the values the material is made of. */
	const LiquidKeys: LiquidKey[]
	/**
	 * The tint of a surface that opens over the menu itself, denser than `liquid`'s own by half of
	 * what it lets through: rows of text stand behind it, and the ones over it have to win.
	 */
	function PopoverTint(liquid: IThemeLiquid): number
	/** The shape `liquid` gives a switch. */
	function LiquidSwitchOf(liquid: Nullable<IThemeLiquid>): ELiquidSwitch
	/**
	 * Whether two looks are the same: the shape of the switches, the blur and the edge to the dp, the
	 * rest to the percent.
	 */
	function LiquidEqual(a: IThemeLiquid, b: IThemeLiquid): boolean
	/** The ready-made look these values make whatever the switches, or {@link ELiquidStyle.Custom}. */
	function LiquidStyleOf(liquid: IThemeLiquid): ELiquidStyle
	/** Whether the host draws liquid glass. Without it a theme that wears it falls back to blur. */
	function LiquidSupported(): boolean
	/** Whether the host draws the thumbs of controls as glass. Without it they keep their plain faces. */
	function LensSupported(): boolean
	/**
	 * The part of the host's `glass` shader that says how the material is drawn, for a surface whose
	 * own color is `light` or dark: the picture behind is toned down away from the text over it, so
	 * a light surface keeps it bright and a dark one dark.
	 */
	function LiquidShaderArgs(liquid: IThemeLiquid, light: boolean): string
}
