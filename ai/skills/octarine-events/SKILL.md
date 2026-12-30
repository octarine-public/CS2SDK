---
name: octarine-events
description: Use when subscribing to game events or deciding what runs per tick and what per frame.
---

# Events

- Subscribe once, at the top of the module: `Events.on("Name", handler)`. The names and their arguments
  are the keys of the SDK's `EventsMap`.
- Per tick (`PostDataUpdate`, with the time since the last one): game state and decisions. How a script
  acts is the game's own: read the octarine-orders skill.
- Drawing has three passes, each only while `GameState.CanDrawOverlays`: `Draw` every frame, `Draw2D`
  about 30 times a second, `WorldDraw` for the `WorldDraw.*` shapes in world units. In Dota 2 a
  `MenuSDK.Canvas` drawn in `Draw2D` stays on screen until the next pass, so a screen panel that changes
  only with the game state goes there; in Deadlock and Counter-Strike 2 it does not stay, so canvases draw
  in `Draw`.
- `GameStarted` / `GameEnded` bracket a match: clear per-match state on `GameEnded`.
- `EntityCreated` / `EntityDestroyed` keep a set of your own current when you need a filtered subset;
  check the class with `instanceof` and forget the entity when it is destroyed. For all entities of a
  class, `EntityManager.GetEntitiesByClass(Class)` already is that list.
- Return early while `State.value` (and the feature's own switch) is off.

# The game's own messages

- `NetMessages.Send(type, fields)` sends the server one of the game's protobuf messages and
  `NetMessages.on(type, handler)` hears one from it. Declare the type first, pasted as Valve's `.proto` has
  it with every type it names above it: `SharedSDK.ParseProtobufDesc(text)`. The ids come from the game.
- `GCMessages.Send(number, type, fields)` and `GCMessages.on(number, type, handler)` do the same
  with the Game Coordinator, by the message's number in the game's enum. An answer is a message of its own.
- Prefer the SDK's own call where there is one (orders, chat, console commands). Send on a change, never
  every tick: past 64 messages at once or 32 a second `NetMessages.Send` answers `false`.
