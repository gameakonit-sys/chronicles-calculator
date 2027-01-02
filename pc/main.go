// Chronicles Companion - portable local web companion.
// No third-party Go dependencies; all web assets are embedded at build time.
package main

import (
 "bufio"
 "bytes"
 "embed"
 "errors"
 "flag"
 "fmt"
 "io/fs"
 "net"
 "net/http"
 "os"
 "os/exec"
 "path"
 "path/filepath"
 "runtime"
 "strings"
 "time"
)

//go:embed web
var embedded embed.FS

const (
 version = "1.0.6"
 build = "1.0.6-r1"
 address = "127.0.0.1:8765"
 launchURL = "http://" + address + "/index.html?pc=" + build
)

func webAssets() fs.FS {
 assets, err := fs.Sub(embedded, "web")
 if err != nil { panic(err) }
 return assets
}

var mimeTypes = map[string]string{
 ".html": "text/html; charset=utf-8",
 ".js": "application/javascript; charset=utf-8",
 ".json": "application/json; charset=utf-8",
 ".webmanifest": "application/manifest+json; charset=utf-8",
 ".svg": "image/svg+xml",
 ".md": "text/plain; charset=utf-8",
 ".txt": "text/plain; charset=utf-8",
 ".png": "image/png",
 ".ico": "image/x-icon",
}

func staticHandler(assets fs.FS) http.Handler {
 return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
  w.Header().Set("Cache-Control", "no-store")
  w.Header().Set("X-Content-Type-Options", "nosniff")
  // Prevent arbitrary Host headers (including DNS rebinding) from accessing
  // the localhost service. No network access, upload endpoint or directory listing.
  if r.Host != address {
   http.Error(w, "Use "+launchURL, http.StatusForbidden)
   return
  }
  if r.Method != http.MethodGet && r.Method != http.MethodHead {
   w.Header().Set("Allow", "GET, HEAD")
   http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
   return
  }
  file := strings.TrimPrefix(r.URL.Path, "/")
  if file == "" { file = "index.html" }
  if !fs.ValidPath(file) || strings.Contains(file, "\\") {
   http.NotFound(w, r)
   return
  }
  kind, allowed := mimeTypes[path.Ext(file)]
  if !allowed {
   http.NotFound(w, r)
   return
  }
  content, err := fs.ReadFile(assets, file)
  if err != nil {
   http.NotFound(w, r)
   return
  }
  w.Header().Set("Content-Type", kind)
  http.ServeContent(w, r, file, time.Time{}, bytes.NewReader(content))
 })
}

func selfTest(assets fs.FS) error {
 required := []string{"index.html", "profile.js", "i18n.js", "catalog.json", "news.json", "socket-stones.json", "manifest.webmanifest", "sw.js", "assets/icons/ATTRIBUTION.md"}
 for _, name := range required {
  b, err := fs.ReadFile(assets,name)
  if err != nil || len(b)==0 { return fmt.Errorf("missing embedded asset %s: %v",name,err) }
 }
 html, _ := fs.ReadFile(assets,"index.html")
 for _, marker := range []string{"chronicles-pc-build", "profile.js?pc="+build, "i18n.js?pc="+build, "Fluid desktop workspace", "navigator.serviceWorker.getRegistrations"} {
  if !bytes.Contains(html, []byte(marker)) { return fmt.Errorf("missing PC marker: %s",marker) }
 }
 return nil
}

func openBrowser(url string) error {
 var cmd *exec.Cmd
 switch runtime.GOOS {
 case "windows":
  root := os.Getenv("SystemRoot")
  if root == "" { return errors.New("SystemRoot unavailable") }
  // An absolute path and a constant loopback URL avoid shell interpolation.
  cmd = exec.Command(filepath.Join(root,"System32","rundll32.exe"), "url.dll,FileProtocolHandler", url)
 case "darwin":
  cmd = exec.Command("open",url)
 default:
  cmd = exec.Command("xdg-open",url)
 }
 if err := cmd.Start(); err != nil { return err }
 go func(){ _=cmd.Wait() }()
 return nil
}

func main() {
 noBrowser := flag.Bool("no-browser",false,"serve locally without opening a browser")
 check := flag.Bool("self-test",false,"validate embedded PC assets and exit")
 showVersion := flag.Bool("version",false,"print version and exit")
 flag.Parse()
 if *showVersion { fmt.Println("Chronicles Companion PC "+version+" ("+build+")");return }
 assets := webAssets()
 if err := selfTest(assets);err!=nil{
  fmt.Fprintln(os.Stderr,"ERROR:",err)
  if !*noBrowser && !*check && runtime.GOOS=="windows"{fmt.Println("Press Enter to close.");_,_=bufio.NewReader(os.Stdin).ReadString('\n')}
  os.Exit(1)
 }
 if *check { fmt.Println("PASS: embedded PC assets");return }
 listener,err:=net.Listen("tcp4",address)
 if err!=nil{
  fmt.Fprintln(os.Stderr,"Cannot open",address,". Close the old preview or other Chronicle Companion window and try again.")
  fmt.Fprintln(os.Stderr,err)
  if !*noBrowser&&runtime.GOOS=="windows"{fmt.Println("Press Enter to close.");_,_=bufio.NewReader(os.Stdin).ReadString('\n')}
  os.Exit(1)
 }
 defer listener.Close()
 server:= &http.Server{Handler: staticHandler(assets),ReadHeaderTimeout:5*time.Second,IdleTimeout:60*time.Second,MaxHeaderBytes:16<<10}
 fmt.Println("Chronicles Companion PC "+version+" - Windows portable")
 fmt.Println("Open:",launchURL)
 fmt.Println("Local only. Close this window or press Ctrl+C to exit.")
 if !*noBrowser {
  if err := openBrowser(launchURL);err!=nil{fmt.Println("Could not open browser automatically:",err,". Open the URL above.")}
 }
 if err := server.Serve(listener);err!=nil&&!errors.Is(err,http.ErrServerClosed){
  fmt.Fprintln(os.Stderr,"Server stopped:",err);os.Exit(1)
 }
}
