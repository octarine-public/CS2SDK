// AUTO-GENERATED - do not edit.
/** What a protobuf field holds, numbered as protobuf numbers its own types. */
type ProtoType = ProtoType.TYPE_DOUBLE | ProtoType.TYPE_FLOAT | ProtoType.TYPE_INT64 | ProtoType.TYPE_UINT64 | ProtoType.TYPE_INT32 | ProtoType.TYPE_FIXED64 | ProtoType.TYPE_FIXED32 | ProtoType.TYPE_BOOL | ProtoType.TYPE_STRING | ProtoType.TYPE_GROUP | ProtoType.TYPE_MESSAGE | ProtoType.TYPE_BYTES | ProtoType.TYPE_UINT32 | ProtoType.TYPE_ENUM | ProtoType.TYPE_SFIXED32 | ProtoType.TYPE_SFIXED64 | ProtoType.TYPE_SINT32 | ProtoType.TYPE_SINT64
declare namespace ProtoType {
	type TYPE_DOUBLE = 1
	type TYPE_FLOAT = 2
	type TYPE_INT64 = 3
	type TYPE_UINT64 = 4
	type TYPE_INT32 = 5
	type TYPE_FIXED64 = 6
	type TYPE_FIXED32 = 7
	type TYPE_BOOL = 8
	type TYPE_STRING = 9
	type TYPE_GROUP = 10
	type TYPE_MESSAGE = 11
	type TYPE_BYTES = 12
	type TYPE_UINT32 = 13
	type TYPE_ENUM = 14
	type TYPE_SFIXED32 = 15
	type TYPE_SFIXED64 = 16
	type TYPE_SINT32 = 17
	type TYPE_SINT64 = 18
}
/** How many values a protobuf field holds, and how a list of them is written. */
type ProtoFieldType = ProtoFieldType.OPTIONAL | ProtoFieldType.REPEATED | ProtoFieldType.PACKED | ProtoFieldType.REQUIRED
declare namespace ProtoFieldType {
	type OPTIONAL = 0
	type REPEATED = 1
	type PACKED = 2
	type REQUIRED = 3
}
/** One field of a declared protobuf message. */
type ProtoFieldDescription = {
	/** The key its value has in a decoded message and in one to encode. */
	name: string
	/** What each of its values is. */
	type: ProtoType
	/** Whether it holds one value or a list, and whether the list is packed. */
	protoType: ProtoFieldType
	/** The fields of the nested message; only on a field that holds messages. */
	protoDesc?: ProtoDescription
	/** What a decoded message holds when its bytes lack the field; `undefined` leaves it out. */
	defaultValue?: boolean | number | bigint
}
/** A declared protobuf message: its fields by their numbers. */
type ProtoDescription = Map<number, ProtoFieldDescription>
