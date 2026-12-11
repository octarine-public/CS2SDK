// AUTO-GENERATED - do not edit.
/**
 * Finds the panels of the game's Panorama windows. Use the `Source2SDK.Panorama` instance: a
 * bare `Panorama` is the host's own namespace.
 */
declare class CPanorama {
	/**
	 * The root panel of a Panorama window, or undefined while the window does not exist.
	 * @example
	 * const hud = Panorama.Root(PanoramaWindow.Hud)
	 */
	public Root(window: string): Nullable<Panel>
	/**
	 * Finds a panel by id anywhere under a window. A hit is kept until the panel or its window is
	 * destroyed, so asking again costs one native call. A miss walks every panel under the window:
	 * on every call until the game SDK has called `SetPanoramaFrameTracksPanels`, then at most once
	 * between two `PanoramaFrame`s, which come every frame while the game's UI keeps changing. To
	 * wait for a panel that may not be built, look under the nearest panel that holds it instead.
	 * @example
	 * const map = Panorama.Find(PanoramaWindow.Hud, "map_render")
	 */
	public Find(window: string, id: string): Nullable<Panel>
	/**
	 * Drops every panel and every miss {@link Find} keeps for `window`, so the next `Find` walks
	 * its tree again. The SDK calls it when a window is created or destroyed.
	 */
	public Forget(window: string): void
	/** Stops the handler whose handle `Panel.OnEvent` answered. Main thread only. */
	public RemoveEventHandler(handle: number): void
	/**
	 * Sends the event `event` describes, written as Panorama writes one (`Name( argument, … )`), to
	 * whatever handles it with no panel named, after `delay` seconds.
	 * @example
	 * Source2SDK.Panorama.DispatchEvent("PanoramaComponent_Store_PurchaseCompleted( '42' )")
	 */
	public DispatchEvent(event: string, delay?: number): void
}
