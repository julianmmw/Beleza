"""Serve the Beleza Fitness storefront locally with Python's standard library."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


if __name__ == "__main__":
    project_dir = Path(__file__).resolve().parent
    handler = lambda *args, **kwargs: SimpleHTTPRequestHandler(  # noqa: E731
        *args, directory=str(project_dir), **kwargs
    )
    address = ("127.0.0.1", 8000)
    print(f"Beleza Fitness is running at http://{address[0]}:{address[1]}")
    try:
        ThreadingHTTPServer(address, handler).serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
