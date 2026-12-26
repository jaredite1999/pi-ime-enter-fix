# IME Enter Fix

A small plugin for [Pi Roam](https://pi.dev) that stops the Enter you press to confirm an input method (IME) candidate —
Chinese, Japanese, Korean… — from being sent as the message.

Pi Roam's composer already ignores Enter while an input method is composing, but two common cases still arrive as a
plain Enter:

- Safari reports the key that ends a composition as `keyCode` 229 with `isComposing` false;
- some input methods end the composition just before the Enter keydown itself.

This plugin watches `keydown` on the page in the capture phase and stops such an Enter before the composer sees it. A
real Enter (not in a composition) still sends as usual, and Shift+Enter still adds a line.

中文说明：用中文输入法按回车选候选词时，这条回车有时会被当成「发送」。这个插件把它拦下来；正常回车照常发送。

## Install

```sh
pi-roam plugin install npm:pi-ime-enter-fix
```

Or on the Plugins page, choose **Add plugin** and enter `npm:pi-ime-enter-fix`.

Turn it off or remove the plugin source to undo it.

## License

MIT
