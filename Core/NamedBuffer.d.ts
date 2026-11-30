// AUTO-GENERATED - do not edit.
/** A session-local exchange slot shared by packages using the same name and value type. */
interface NamedBuffer<T> {
	/** The last value written under this name, or `undefined` before the first write. */
	read(): T | undefined
	/** Replaces the value read by every buffer with the same name for this session. */
	write(value: T): void
}
