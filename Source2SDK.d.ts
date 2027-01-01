// AUTO-GENERATED - do not edit.
/** Everything source2-sdk publishes, under one name. What is not also a global is reached only here. */
declare const Source2SDK: {
	/** Every entity the SDK holds, by entity index. */
	readonly AllEntitiesAsMap: Map<number, INativeEntity>
	readonly CCameraManager: typeof CCameraManager
	readonly CConVars: typeof CConVars
	readonly CEntityManager: typeof CEntityManager
	readonly CFileSystem: typeof CFileSystem
	readonly CGCMessages: typeof CGCMessages
	readonly CGameState: typeof CGameState
	readonly CInputManager: typeof CInputManager
	readonly CMainThread: typeof CMainThread
	readonly CNetMessages: typeof CNetMessages
	readonly CPanorama: typeof CPanorama
	/**
	 * World-to-screen projection through the engine's own view-projection matrix — the same one the
	 * current frame is rendered with, so results cannot drift from what the player sees.
	 *
	 * `BeginFrame` must run once per frame before anything else; it captures the camera the rest of
	 * the methods project through.
	 */
	readonly CProjection: {
		new (): CProjection
		readonly prototype: CProjection
	}
	readonly CRenderAnchor: typeof CRenderAnchor
	readonly CRenderer: typeof CRenderer
	readonly CSoundSDK: typeof CSoundSDK
	readonly CStringTablesManager: typeof CStringTablesManager
	readonly CTaskManager: typeof CTaskManager
	readonly CWorldDraw: typeof CWorldDraw
	readonly ConVarsSDK: typeof ConVarsSDK
	readonly ERenderAnchorFlags: typeof ERenderAnchorFlags
	/** The game's entities. */
	readonly EntityManager: CEntityManager<INativeEntity>
	readonly Events: typeof Events
	readonly FileSystemSDK: typeof FileSystemSDK
	/** The current map key, qualified as workshop/id/name if the addon contains this map. */
	GetCurrentMapKey(): string
	/**
	 * Relative VPKs to search for a map resource, in order, before the game's shared files.
	 * A workshop/id/name key searches the map inside its package, then the package itself.
	 * Defaults to the current map. Throws if the name is missing or invalid.
	 */
	GetMapArchives(name?: string): readonly string[]
	/**
	 * Sorted, unique .vmat paths for world geometry. Omit the map name for the current map.
	 * Use workshop/id/name for Workshop maps and `includeObjects` for entities and their models.
	 * After the map and its addon, search mounted files as usual or only base packages with `"base"`.
	 * A model without overrides and only one .vmat reference counts it even without draw calls.
	 * Maps are read one at a time. Concurrent calls for the same map and scope share a scan.
	 * The promise rejects for an invalid name or an unreadable world, world node or model.
	 * @example
	 * const materials = await Source2SDK.GetMapMaterials()
	 */
	GetMapMaterials(name?: string, includeObjects?: boolean, fallback?: "mounted" | "base"): Promise<readonly string[]>
	/**
	 * The networked class name a wrapper class was declared under, which is the name the game data
	 * keys everything by — `AbilityStore`, image resolution, the vdata itself. It is the way back
	 * that survives minification: the constructor's own `name` is whatever the bundler left of it,
	 * while this is what `WrapperClass` was told. A class registered under several names answers
	 * with the first, which is the one on its own declaration.
	 */
	GetNameByConstructor(constructor: Constructor<INativeEntity>): Nullable<string>
	/**
	 * Whether a .vmat has any of the listed integer features enabled.
	 * Search the archives in order before mounted files or base packages. Returns false if unreadable.
	 */
	HasMaterialFeature(path: string, features: readonly string[], archives?: readonly string[], fallback?: "mounted" | "base"): boolean
	/** The keys and mouse buttons held down, and where the cursor is. */
	readonly InputManager: CInputManager
	readonly InputMessage: typeof InputMessage
	/**
	 * Has `Draw2D` fire on the next frame, where it otherwise waits its turn at about 30 passes a
	 * second. One call covers one frame: call it on every frame something the user moves by hand is
	 * on screen, such as a panel being dragged, so the motion does not step.
	 */
	InvalidateDraw2D(): void
	readonly MainThread: typeof MainThread
	/**
	 * The emitter the core fires its events into, each with the arguments the core gave it. `Events`
	 * carries what the SDK makes of them.
	 */
	readonly NativeEvents: EventEmitter<NativeEventsMap>
	readonly NetworkedParticle: typeof NetworkedParticle
	readonly Panel: typeof Panel
	/** The game's Panorama windows and the panels in them. */
	readonly Panorama: CPanorama
	readonly PanoramaScript: typeof PanoramaScript
	/** World-to-screen projection through the camera of the frame being drawn. */
	readonly Projection: CProjection
	/** The game's viewport: its size, scaling to it, and projection through the game camera. */
	readonly Renderer: CRenderer
	readonly SoundSDK: typeof SoundSDK
	readonly StringTables: typeof StringTables
	readonly TaskManager: typeof TaskManager
	readonly WASM: typeof WASM
	readonly WorldDraw: typeof WorldDraw
}
