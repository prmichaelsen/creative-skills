#!/usr/bin/env python3
"""Stop hook for the rename-session skill: keep the "%" marker in step.

Opt-in. Does nothing unless ~/.claude/title-marker.json exists with
{"enabled": true}. Optional "threshold" (default 200000 tokens).

After each turn it reads the context size from the transcript (the
last main-thread assistant message: input + cache read + cache
creation tokens). When the marker should flip, or on the first turn
of a transcript (which includes after /clear), it blocks the stop once
and tells Claude to fix only the "%" in the session title. A hook
cannot set the title itself: that takes the session MCP tools.

State: ~/.claude/state/title-marker/<session_id> ("on" or "off").
"""
import json
import os
import sys

CONFIG = os.path.expanduser("~/.claude/title-marker.json")
STATE_DIR = os.path.expanduser("~/.claude/state/title-marker")
DEFAULT_THRESHOLD = 200_000


def load_config():
    try:
        with open(CONFIG) as f:
            cfg = json.load(f)
    except (OSError, ValueError):
        return None
    if not isinstance(cfg, dict) or not cfg.get("enabled"):
        return None
    return cfg


def context_tokens(path):
    last = None
    try:
        with open(path) as f:
            for line in f:
                try:
                    row = json.loads(line)
                except ValueError:
                    continue
                if row.get("isSidechain"):
                    continue
                msg = row.get("message")
                if isinstance(msg, dict) and msg.get("usage"):
                    last = msg["usage"]
    except OSError:
        return None
    if not last:
        return None
    return (last.get("input_tokens", 0)
            + last.get("cache_read_input_tokens", 0)
            + last.get("cache_creation_input_tokens", 0))


def main():
    cfg = load_config()
    if cfg is None:
        return
    try:
        data = json.load(sys.stdin)
    except ValueError:
        return
    if data.get("stop_hook_active"):
        return
    # Only Claude Code Remote sessions have a title to keep in step.
    if not os.environ.get("CLAUDE_CODE_ENVIRONMENT_KIND"):
        return
    sid = data.get("session_id")
    tokens = context_tokens(data.get("transcript_path") or "")
    if not sid or tokens is None:
        return

    threshold = int(cfg.get("threshold") or DEFAULT_THRESHOLD)
    want = "on" if tokens >= threshold else "off"
    state_file = os.path.join(STATE_DIR, sid)
    try:
        with open(state_file) as f:
            have = f.read().strip()
    except OSError:
        have = None
    if have == want:
        return

    os.makedirs(STATE_DIR, exist_ok=True)
    with open(state_file, "w") as f:
        f.write(want)

    if want == "on":
        action = (f"Context is {tokens:,} tokens (>= {threshold:,}): the "
                  "title must carry \"%\" right after its label.")
    else:
        action = (f"Context is {tokens:,} tokens (< {threshold:,}): the "
                  "title must NOT carry \"%\".")
    reason = (
        "rename-session marker check. " + action + " Call "
        "mcp__claude-code-remote__get_session; if the title already "
        "matches, do nothing. Otherwise call set_session_title with the "
        "same label and topic, adding or removing only the \"%\". Do not "
        "mention this to the user; end the turn right after.")
    print(json.dumps({"decision": "block", "reason": reason}))


if __name__ == "__main__":
    main()
