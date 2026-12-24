// AUTO-GENERATED - do not edit.
/**
 * The game's chams: materials built from KV3 text, styles that lay those materials over a mesh, and
 * the style each entity is drawn in. Colors are packed `0xAABBGGRR`. Use the `ChamsSDK` instance.
 */
interface CChams {
	/**
	 * Builds a material from the KV3 text of a `.vmat` and answers the id that names it, -1 while the
	 * chams system is not up yet. The build runs later on the main thread, so a layer whose material
	 * is not built yet does not draw. The same text answers the same material.
	 * @example
	 * const flat = ChamsSDK.CreateMaterial("materials/octarine/flat.vmat", kv3)
	 */
	CreateMaterial(name: string, kv3: string): number
	/**
	 * Declares up to four layers per pass, `visible` in front of the world and `invisible` behind it.
	 * Each layer inherits the entity's color unless its color list supplies one. `keepOriginal` draws
	 * the model under the layers. With both lists empty, true preserves the original colors and false
	 * applies the visible tint. `visiblePriorities` orders visible layers across entities, lowest first.
	 * `visibleSceneCopy` and `invisibleSceneCopy` mark the layers that sample a fresh copy of the
	 * frame in each pass.
	 * @example
	 * ChamsSDK.SetStyle(style, [flat], [flat], undefined, undefined, true)
	 * @example
	 * ChamsSDK.SetStyle(style, [glass], [], undefined, undefined, false, undefined, [true])
	 */
	SetStyle(style: number, visible: number[], invisible: number[], visibleColors?: Nullable<number>[], invisibleColors?: Nullable<number>[], keepOriginal?: boolean, visiblePriorities?: number[], visibleSceneCopy?: boolean[], invisibleSceneCopy?: boolean[]): void
	/**
	 * Writes `value` into parameter `name` of a built material, a number to all four components. It
	 * lands on the next frame. False when the material is not built yet or has no such parameter.
	 */
	SetMaterialParam(material: number, name: string, value: number | number[]): boolean
	/**
	 * Draws the entity whose custom id is `entity` in style `style`, tinted `visibleColor` in front
	 * of the world and `invisibleColor` behind it, until {@link RemoveEntityStyle}. The per-frame
	 * call.
	 */
	SetEntityStyle(entity: number, style: number, visibleColor: number, invisibleColor: number): void
	/** Whether the host can split an entity's style ({@link SetEntitySplitStyle}). */
	get CanSplitEntityStyle(): boolean
	/**
	 * Draws the parts of entity `entity` whose material name contains `materialPart`, such as the
	 * bare hands a glove model draws around the glove, in a style of their own; a negative style
	 * leaves them as they are and `""` clears it. The entity's own style has to be on for either to
	 * draw. False on a host that cannot ({@link CanSplitEntityStyle}).
	 */
	SetEntitySplitStyle(entity: number, materialPart: string, style: number, visibleColor: number, invisibleColor: number): boolean
	/** Draws the entity whose custom id is `entity` in its own material again, its split included. */
	RemoveEntityStyle(entity: number): void
	/**
	 * Takes the style off every entity. A style outlives the script that set it, so a script clears
	 * what its previous load left on before it claims style ids of its own.
	 */
	RemoveEntityStyles(): void
	/**
	 * Draws every lag compensation pose in `slot`, 0 to 3, in style `style`, tinted per pass; a
	 * negative style stops the slot drawing.
	 */
	SetLagPoseStyle(slot: number, style: number, visibleColor: number, invisibleColor: number): void
	/**
	 * Draws `entity`'s model once more, skinned by `matrices` (see {@link SkinningOf}), for
	 * `lifetimeMs` in the style {@link SetLagPoseStyle} gave `slot`. A slot holds one pose per
	 * entity, so a new one replaces the last. False when the host refused it.
	 * @example
	 * const matrices = ChamsSDK.SkinningOf(pawn)
	 * if (matrices !== undefined) {
	 * 	ChamsSDK.DrawLagPose(pawn, 3, matrices, 5000)
	 * }
	 */
	DrawLagPose(entity: Entity, slot: number, matrices: Float32Array, lifetimeMs: number): boolean
	/** Takes down the pose {@link DrawLagPose} left drawing for `entity` in `slot`. */
	RemoveLagPose(entity: Entity, slot: number): void
	/** Takes down every pose {@link DrawLagPose} left drawing. */
	RemoveLagPoses(): void
	/**
	 * The matrices that stand `entity`'s model in the pose it is drawn in right now, for
	 * {@link DrawLagPose}: a world space 3x4 matrix per bone, row by row. Nothing while its
	 * skeleton is unknown, past 128 bones, or when a read fails.
	 */
	SkinningOf(entity: Entity): Nullable<Float32Array>
	/** Outlines the entity whose custom id is `entity` in `color`; a color with alpha 0 removes it. */
	SetEntityGlow(entity: number, color: number): void
}
/** The game's chams: the one {@link CChams}. */
declare const ChamsSDK: CChams
