// AUTO-GENERATED - do not edit.
declare namespace MenuSDK {
	/** A language the AI chat runs in. */
	type AssistantLanguage = "en" | "ru" | "zh"
	/** A text for the model: English, or one per language with English required. */
	type AssistantText = string | {
		readonly en: string
		readonly ru?: string
		readonly zh?: string
	}
	/** `"read"` runs without asking; `"act"` changes something and is treated as a change of the menu. */
	type AssistantToolKind = "read" | "act"
	/** `"append"` adds a package's prompt block after the base prompt; `"replace"` puts it in its place. */
	type AssistantPromptMode = "append" | "replace"
	/** A string argument. `maxLength` counts characters. */
	interface IAssistantStringSchema {
		/** Always `"string"`: the argument arrives as a string. */
		readonly type: "string"
		/** What the argument is, for the model: at most 200 characters. */
		readonly description?: string
		/** The only strings allowed, 1 to 64 of them; the argument's type is their union. */
		readonly enum?: readonly string[]
		/** The most characters the string may have. */
		readonly maxLength?: number
	}
	/** A number argument; `"integer"` takes whole numbers only. */
	interface IAssistantNumberSchema {
		/** Any number, or `"integer"` for whole numbers. */
		readonly type: "number" | "integer"
		/** What the argument is, for the model: at most 200 characters. */
		readonly description?: string
		/** The only numbers allowed, 1 to 64 of them; the argument's type is their union. */
		readonly enum?: readonly number[]
		/** The smallest number allowed. */
		readonly minimum?: number
		/** The largest number allowed. */
		readonly maximum?: number
	}
	/** A `true` or `false` argument. */
	interface IAssistantBooleanSchema {
		/** `true` or `false`. */
		readonly type: "boolean"
		/** What the argument is, for the model: at most 200 characters. */
		readonly description?: string
	}
	/** A list argument, every element of the one schema `items`. */
	interface IAssistantArraySchema {
		/** A list. */
		readonly type: "array"
		/** What the argument is, for the model: at most 200 characters. */
		readonly description?: string
		/** The schema every element fits. */
		readonly items: AssistantSchema
	}
	/**
	 * An object argument, and the root of a tool's parameters: `properties` by name
	 * (`[A-Za-z0-9_]{1,32}`), `required` the names the model must give. Other keys are refused.
	 */
	interface IAssistantObjectSchema {
		/** Always `"object"`: the arguments arrive as one object. */
		readonly type: "object"
		/** What the argument is, for the model: at most 200 characters. */
		readonly description?: string
		/** The object's fields by name; a field left out of `required` may be missing. */
		readonly properties: Readonly<Record<string, AssistantSchema>>
		/** The names of `properties` the model must always give. */
		readonly required?: readonly string[]
	}
	/**
	 * The JSON Schema subset a tool's parameters are written in: at most 4 levels deep and 2048
	 * bytes, a description at most 200 characters, an `enum` of 1 to 64 values.
	 */
	type AssistantSchema = IAssistantStringSchema | IAssistantNumberSchema | IAssistantBooleanSchema | IAssistantArraySchema | IAssistantObjectSchema
	/**
	 * The value a schema describes: the type a tool's arguments arrive in, read off its parameters.
	 * @example
	 * const where = { type: "object", properties: { lane: { type: "integer" } } } as const
	 * type Where = MenuSDK.AssistantValue<typeof where> // { lane?: number }
	 */
	type AssistantValue<S> = S extends {
		readonly enum: readonly (infer E)[]
	} ? E : S extends {
		readonly type: "string"
	} ? string : S extends {
		readonly type: "number" | "integer"
	} ? number : S extends {
		readonly type: "boolean"
	} ? boolean : S extends {
		readonly type: "array"
		readonly items: infer I
	} ? AssistantValue<I>[] : S extends {
		readonly type: "object"
		readonly properties: infer P
	} ? AssistantObjectValue<P, S extends {
		readonly required: readonly (infer R)[]
	} ? R : never> : unknown
	/** The object of `properties` P whose names R are required and the rest may be missing. */
	type AssistantObjectValue<P, R> = {
		-readonly [K in keyof P as K extends R ? K : never]: AssistantValue<P[K]>
	} & {
		-readonly [K in keyof P as K extends R ? never : K]?: AssistantValue<P[K]>
	} extends infer O ? {
		[K in keyof O]: O[K]
	} : never
	/** The parameters of a tool that takes no arguments. */
	interface IAssistantNoParameters {
		/** Always `"object"`: the tool is called with an empty object. */
		readonly type: "object"
		/** No fields. */
		readonly properties: Readonly<Record<never, never>>
	}
	/** A tool the model can call, as {@link CAssistant.RegisterTool} takes it. */
	interface IAssistantTool<S extends IAssistantObjectSchema = IAssistantObjectSchema> {
		/** `[a-z0-9_]{1,32}`, the tool's name in its package; a second tool of the name replaces the first. */
		readonly name: string
		/** What the tool gives and when to call it, at most 600 characters a language: the model picks tools by it. */
		readonly description: AssistantText
		/** The arguments as a JSON Schema object; none when left out. */
		readonly parameters?: S
		/** `"read"` when left out. */
		readonly kind?: AssistantToolKind
		/**
		 * Milliseconds, up to 600000, a result is given again for the same arguments in the same
		 * language without running the tool; 0, the default, runs it every call. An `"act"` tool keeps 0.
		 */
		readonly cacheMs?: number
	}
	/** What a tool and a context provider are told about the call. */
	interface IAssistantCall {
		/** The language of the chat. */
		readonly lang: AssistantLanguage
	}
	/**
	 * What the AI chat may call and know of a script: its tools, its context, its prompt block and its
	 * notes, all kept under the package that registers them. Register them once when the script loads:
	 * every change of the tools, the prompt or the notes is a new manifest the server checks anew.
	 * @example
	 * MenuSDK.Assistant.RegisterTool(
	 * 	{
	 * 		name: "spawn_timer",
	 * 		description: "Seconds until the next wave of troopers spawns",
	 * 		parameters: {
	 * 			type: "object",
	 * 			properties: { lane: { type: "integer", minimum: 1, maximum: 4 } },
	 * 			required: ["lane"]
	 * 		},
	 * 		cacheMs: 1000
	 * 	},
	 * 	({ lane }) => ({ lane, seconds: NextWaveIn(lane) })
	 * )
	 */
	class CAssistant {
		/**
		 * Registers `tool`, run by `run` inside the package when the model calls it, with arguments
		 * that fit its parameters. `run` gives a JSON value of at most 8192 bytes, or a promise of one
		 * settled within 5 s. `false` and an error in the console when a rule of the tool is broken.
		 */
		public RegisterTool<const S extends IAssistantObjectSchema = IAssistantNoParameters>(tool: IAssistantTool<S>, run: (args: AssistantValue<S>, call: IAssistantCall) => unknown): boolean
		/**
		 * Gives the model `provider`'s object with every message: what the user would otherwise have to
		 * tell it, such as the hero and the time of the match. It runs at once, before each message, and
		 * is left out when it throws, takes over 50 ms, gives no object or over 1024 bytes of JSON.
		 * @example
		 * let kills = 0
		 * MenuSDK.Assistant.SetContext(() => ({ kills }))
		 */
		public SetContext(provider: (call: IAssistantCall) => Nullable<object>): boolean
		/**
		 * Gives the model `text`, at most 4000 characters a language, as instructions of this package.
		 * `"replace"` puts it in place of the base prompt where the server allows the package to.
		 */
		public SetPrompt(text: AssistantText, mode?: AssistantPromptMode): boolean
		/**
		 * Adds the note `id` (`[a-z0-9_]{1,32}`), at most 1500 characters a language, to what the model
		 * finds when a message is about it; up to 32 notes, a second note of the id replaces the first.
		 */
		public AddNote(id: string, text: AssistantText): boolean
	}
	/** The AI chat's side of the scripts: their tools, context, prompt and notes. */
	const Assistant: CAssistant
}
