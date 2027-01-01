// AUTO-GENERATED - do not edit.
/**
 * Has the game read other files in place of its own while redirects are on: each list maps the
 * game's paths to the files that stand in for them, files of a script or others of the game.
 * @example
 * const handle = FileSystemSDK.AddRedirectList("my-mod", {
 * 	"materials/dev/reflectivity_50.vmat_c": file
 * })
 * FileSystemSDK.EnableRedirects(true)
 */
declare class CFileSystem {
	/** Whether the host redirects reads; on one that does not, the calls that change lists throw. */
	public get IsAvailable(): boolean
	/**
	 * Adds `redirects`, game path to file on disk, as a list called `name`; answers the handle
	 * {@link RemoveRedirectList} takes. A path stays with the first list that names it.
	 */
	public AddRedirectList(name: string, redirects: {
		readonly [path: string]: string
	}): number
	/** Removes the list `handle` names. */
	public RemoveRedirectList(handle: number): void
	/** Turns the redirects of every list on or off. */
	public EnableRedirects(enable: boolean): void
	/**
	 * Whether the game takes a change of `file`'s redirect while a map is on, by the file's ending:
	 * a material, a texture or an interface image at once, a sound or a particle the next time one
	 * starts. False for a kind this game takes at its next load, and on a host that cannot tell.
	 * @example
	 * FileSystemSDK.AppliesLive("particles/ui/ping_world.vpcf_c")
	 */
	public AppliesLive(file: string): boolean
	/**
	 * Mounts the VPK at `path`, a file of a script's resources, in front of the game's files: a
	 * redirect can then name a file inside it by its path there. It stays mounted until the game
	 * closes. Answers whether it is mounted; false on a host that cannot mount one.
	 */
	public MountPack(path: string): boolean
}
/** The redirects of the game's file reads. */
declare const FileSystemSDK: CFileSystem
