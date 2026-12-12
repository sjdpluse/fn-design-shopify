import http.server, socketserver, webbrowser, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
with socketserver.TCPServer(("", 0), http.server.SimpleHTTPRequestHandler) as httpd:
    port = httpd.server_address[1]
    url = f"http://localhost:{port}/"
    print("Serving " + url + "   (press Ctrl+C to stop)")
    try:
        webbrowser.open(url)
    except Exception:
        pass
    httpd.serve_forever()
