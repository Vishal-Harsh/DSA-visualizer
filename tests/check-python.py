"""Run the site's copyable snippets in CPython without importing site code."""

from collections import deque
from contextlib import redirect_stdout
from io import StringIO
import json
import sys
import traceback


def linked_list(cls, values, doubly):
    head = None
    for value in reversed(values):
        node = cls(value)
        node.next = head
        if head is not None and doubly:
            head.prev = node
        head = node
    return head


def level_order_tree(cls, values):
    if not values or values[0] is None:
        return None
    root = cls(values[0])
    queue = deque([root])
    children = iter(values[1:])
    while queue:
        parent = queue.popleft()
        for side in ("left", "right"):
            value = next(children, None)
            if value is not None:
                child = cls(value)
                setattr(parent, side, child)
                queue.append(child)
    return root


def unpack_list(node, doubly):
    values = []
    visited = set()
    prev = None
    while node is not None:
        if id(node) in visited:
            raise ValueError("linked list contains a cycle")
        visited.add(id(node))
        if doubly and node.prev is not prev:
            raise ValueError(f"incorrect prev link at list position {len(values)}")
        values.append(node.val)
        prev, node = node, node.next
    return values


def unpack_tree(root):
    queue = deque([root])
    values = []
    visited = set()
    while queue:
        node = queue.popleft()
        if node is None:
            values.append(None)
            continue
        if id(node) in visited:
            raise ValueError("tree contains a repeated node")
        visited.add(id(node))
        values.append(node.val)
        queue.extend((node.left, node.right))
    while values and values[-1] is None:
        values.pop()
    return values


def run(problem, args):
    # Every case starts with precisely the definitions a learner would copy.
    filename = problem["id"] + ".py"
    env = {"__name__": "__main__"}
    seen = set()
    remaining = 100_000

    def watch(frame, event, arg):
        nonlocal remaining
        if frame.f_code.co_filename != filename:
            return None
        if event == "line":
            remaining -= 1
            if remaining < 0:
                raise RuntimeError("over 100,000 Python steps, check the loop condition")
            seen.add(frame.f_lineno)
        return watch

    try:
        with redirect_stdout(StringIO()):
            program = compile(problem["source"], filename, "exec")
            sys.settrace(watch)
            try:
                exec(program, env)
                for i, kind in enumerate(problem["types"]):
                    if kind == "Node":
                        args[i] = linked_list(env[kind], args[i], problem["doubly"])
                    elif kind == "Tree":
                        args[i] = level_order_tree(env[kind], args[i])
                answer = env["solve"](*args)
            finally:
                sys.settrace(None)
        if problem["output"] == "Node":
            answer = unpack_list(answer, problem["doubly"])
        elif problem["output"] == "Tree":
            answer = unpack_tree(answer)
        # Reject non-finite results and unsupported return types here, so the
        # caller gets the name of the failing exercise rather than a JSON error.
        json.dumps(answer, allow_nan=False)
        return {"answer": answer, "lines": sorted(seen)}
    except Exception as error:
        lines = [entry.lineno for entry in traceback.extract_tb(error.__traceback__)
                 if entry.filename == filename]
        line = getattr(error, "lineno", None) or (lines[-1] if lines else None)
        source = problem["source"].splitlines()
        where = f"line {line} `{source[line-1].strip()}` " if line and line <= len(source) else ""
        return {"error": f"{where}{type(error).__name__} {error}"}


if __name__ == "__main__":
    problems = json.loads(sys.stdin.buffer.read())
    results = [[run(problem, args) for args in problem["cases"]] for problem in problems]
    print(json.dumps(results, allow_nan=False))
