// AUTO-GENERATED - do not edit.
declare namespace MenuSDK {
	/** How a kind of control is laid out as a lens; lengths are in dp, thumb sizes are halves. */
	interface ILensShape {
		/** How tall the control's box is; the rail is centred on it. */
		readonly height: number
		/** How wide it is, for a control of one width. */
		readonly width?: number
		/** How tall the rail is. */
		readonly railHeight: number
		/** The rail's corner radius on the theme's corner scale. */
		readonly radius: number
		/** How far in from either end the travel of the thumb's centre starts. */
		readonly lead: number
		/** Half the width and half the height of a thumb at rest. */
		readonly rest: readonly [number, number]
		/** The same of a raised one. */
		readonly raised: readonly [number, number]
		/**
		 * How the rail is filled: 0 up to the thumb, 1 all of it, 2 between two thumbs, 3 a ramp of
		 * colors from end to end, 4 the field of one hue, whose thumb goes both ways.
		 */
		readonly fill: 0 | 1 | 2 | 3 | 4
		/** Whether the thumb is raised by travelling, not only by being held. */
		readonly travels: boolean
		/** How much smaller the rail looks through the middle of the glass, as a share of its size. */
		readonly shrink: number
		/** How far the very edge of the glass bends the rail, in half heights of the raised thumb. */
		readonly bend: number
		/** How wide the bent edge is, in half heights too. */
		readonly bevel: number
	}
	/** A color of the rail's ramp and where along the travel it stands, 0 to 1. */
	interface ILensStop {
		/** The color, `#rrggbb`. */
		readonly hex: string
		/** Its place along the travel of the thumb. */
		readonly at: number
	}
	/** What a lens is painted, in `#rrggbb` or `#rrggbbaa`. */
	interface ILensLook {
		/** The rail where nothing fills it. */
		readonly rail: string
		/** The filled part of the rail. */
		readonly fill: string
		/** The dots of a stepped rail. */
		readonly dot?: string
		/** How many steps the rail is cut into, a dot at each end of one; none without. */
		readonly steps?: number
		/** The hatch over the part of the rail the value cannot reach. */
		readonly held?: string
		/** The least place the value can reach, 0 to 1; 0 without. */
		readonly low?: number
		/** The greatest place the value can reach, 0 to 1; 1 without. */
		readonly high?: number
		/** The ramp that stands in for the fill, up to 12 stops in order. */
		readonly stops?: readonly ILensStop[]
		/**
		 * How much of the ramp shows past the thumb, 0 to 1. Of a color picker's ramp, how opaque its
		 * left end is over a checker of `rail` and `held`.
		 */
		readonly ghost?: number
		/** The color of the thumb at rest; the theme's knob without. */
		readonly knob?: string
		/** How wide the white ring around the thumb at rest is, in dp; none without. */
		readonly ring?: number
	}
	/**
	 * A control drawn as liquid glass: the rail and its thumbs in one shader, whose thumb swells into
	 * a clear lens while it is held or travelling and settles back into a solid knob.
	 */
	interface LensRail extends IMotion {
		/** How the control is laid out. */
		readonly Shape: ILensShape
		/** The decorator that draws this lens. */
		readonly Decorator: string
		/** How long the travel of a thumb is, in dp, which sets how far its speed stretches it. */
		Travel: number
		/** Paints the control as `look` says, in the active theme's glass. */
		Dress(look: ILensLook): void
		/**
		 * Sends a thumb to `at`, 0 to 1 along its travel; one the cursor carries goes there once it is
		 * let go. The first place a thumb is given it takes at once. A thumb that goes both ways takes
		 * its place from the top down as `rise`.
		 */
		Move(at: number, index?: number, rise?: number): void
		/**
		 * Carries a held thumb to `at` under the cursor, whatever the steps of the value. Past the end
		 * of the travel, below 0 or above 1, it gives a little and is drawn out towards the cursor.
		 */
		Drag(at: number, index?: number, rise?: number): void
		/** Whether a value of `steps` steps is cut so fine that its thumb may follow the cursor between them. */
		IsFine(steps: number): boolean
		/** Raises a thumb into a lens, or lets it settle where the value has it. */
		Hold(held: boolean, index?: number): void
		/** Advances the thumbs to `now` and paints them. */
		Tick(now: number): void
		/** Stops the thumbs where they stand. */
		Cancel(): void
		/** Gives the lens back to the host; it is not drawn again. */
		Release(): void
	}
	/**
	 * The hold a press has on the knob of a lens switch: it raises the knob, a drag carries it over,
	 * and it lasts until the button is up, wherever the cursor went meanwhile.
	 */
	interface LensGrip {
		/** Whether the last press took the knob along, which settles the switch in place of a click. */
		Dragged: boolean
		/** Turns the switch over; the last render's. */
		Flip: Nullable<() => void>
		/** Whether there is a glass knob to hold. */
		get Glass(): boolean
		/** Names the lens that is held and how its switch stands. */
		Hold(lens: Nullable<LensRail>, on: boolean): void
		/** Raises the knob under a press at `x`, in dp. */
		Press(x: number): void
		/** Takes the knob along with a cursor that moved to `x`, in dp. */
		Move(x: number): void
		/** Keeps the hold while the cursor is away from the control, until the button is up. */
		Carry(): void
		/** Lets the knob go where the drag left it, and turns the switch over if that is the other side. */
		Release(): void
	}
}
