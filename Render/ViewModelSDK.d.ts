// AUTO-GENERATED - do not edit.
/** A first-person model of the local player: its custom id and the item it shows. */
interface ViewModelPart {
	/** The model's custom entity id, what `ChamsSDK.SetEntityStyle` takes. */
	readonly entity: number
	/** The item definition index it shows, after the skin changer's override. */
	readonly itemDefinition: number
}
/**
 * The local player's first-person models: the weapon in hand, the gloves and the arms they are
 * bone merged onto. They are client-side entities the HUD draws, absent from the entity list. Use
 * the `ViewModelSDK` instance.
 */
interface CViewModel {
	/** Whether the host supports overriding the first-person weapon position and field of view. */
	get HasPositionOverride(): boolean
	/** Sets the right and forward offsets and horizontal field of view. Disable to restore the game's settings. */
	SetPositionOverride(enabled: boolean, x: number, y: number, fov: number): boolean
	/** Whether the host supports local first-person model rotation. */
	get HasRotationOverride(): boolean
	/** Applies local pitch, yaw and roll in degrees while the position override is enabled. */
	SetRotationOverride(pitch: number, yaw: number, roll: number): boolean
	/** The active weapon's first-person model; undefined while there is none. */
	get Weapon(): Nullable<ViewModelPart>
	/** The gloves' first-person model; undefined with no glove item on, or on a host built before it. */
	get Gloves(): Nullable<ViewModelPart>
	/**
	 * The custom entity id of the first-person arms; undefined while there are none, or on a host
	 * built before it.
	 */
	get Arms(): Nullable<number>
}
/** The local player's first-person models: the one {@link CViewModel}. */
declare const ViewModelSDK: CViewModel
