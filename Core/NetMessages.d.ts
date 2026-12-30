// AUTO-GENERATED - do not edit.
/**
 * The game's own messages between the client and the server, by the name of their protobuf type.
 * The type is declared first with `SharedSDK.ParseProtobufDesc`; the ids come from the game. Each
 * game SDK extends it with calls ready to use; use the game's `NetMessages` instance.
 */
declare class CNetMessages {
	/** Hears the host's messages from here on, so one instance serves every script. */
	constructor()
	/**
	 * The ids the game registers messages of the type `name` under, in ascending order; empty for
	 * a type it registers none of. Most types have one, a few share theirs between messages.
	 */
	public IDsOf(name: string): readonly number[]
	/**
	 * Sends the server a message of the type `name`. `msgID` picks one of {@link IDsOf} for a type
	 * that has several. False, and nothing sent, without a connection, past 64 messages at once or
	 * 32 a second after them, and on a host that cannot send. Throws on a field the type does not
	 * have, a type the game does not know, a body of 1500 bytes or more and a message the host
	 * keeps to itself: those of the connection, and its answers to the server's checks.
	 * @example
	 * NetMessages.Send("CDOTAClientMsg_QuickBuyAction", { action: 1, item_ability_id: 1 })
	 */
	public Send(name: string, fields?: ProtobufFields, msgID?: number): boolean
	/**
	 * Calls `listener` with every message of the type `name` the server sends from now on, decoded,
	 * and its id. It runs with the tick's other events, after the entity updates that came with the
	 * message; a lower `priority` runs earlier. A type the game does not know is reported in the
	 * console once a server is joined.
	 * @example
	 * NetMessages.on("CDOTAUserMsg_ChatEvent", msg => console.log(msg.get("type")))
	 */
	public on(name: string, listener: (msg: RecursiveProtobuf, msgID: number) => void, priority?: number): this
	/** Takes off one registration of `listener` under `name`; does nothing when there is none. */
	public removeListener(name: string, listener: (msg: RecursiveProtobuf, msgID: number) => void): this
}
