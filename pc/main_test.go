package main

import (
 "io/fs"
 "net/http"
 "net/http/httptest"
 "strings"
 "testing"
)
func TestEmbeddedAssets(t *testing.T){
 if err:=selfTest(webAssets());err!=nil{t.Fatal(err)}
 count:=0
 err:=fs.WalkDir(webAssets(),".",func(name string,d fs.DirEntry,err error)error{
  if err!=nil{return err}; if d.IsDir(){return nil};count++
  r:=httptest.NewRequest(http.MethodGet,"http://"+address+"/"+name+"?pc="+build,nil)
  w:=httptest.NewRecorder();staticHandler(webAssets()).ServeHTTP(w,r)
  want,err:=fs.ReadFile(webAssets(),name);if err!=nil{return err}
  if w.Code!=200||w.Body.String()!=string(want)||w.Header().Get("Cache-Control")!="no-store"{t.Errorf("asset mismatch: %s (%d)",name,w.Code)}
  return nil
 })
 if err!=nil{t.Fatal(err)}
 if count<30{t.Fatalf("expected complete asset set, got %d",count)}
}
func TestLocalOnly(t *testing.T){
 for _,tc:=range []struct{method,url string;code int}{
  {"GET","http://"+address+"/index.html?pc="+build,200},
  {"GET","http://"+address+"/",200},
  {"HEAD","http://"+address+"/profile.js?pc="+build,200},
  {"GET","http://example.com/index.html",403},
  {"POST","http://"+address+"/index.html",405},
  {"GET","http://"+address+"/assets/",404},
  {"GET","http://"+address+"/../go.mod",404},
  {"GET","http://"+address+"/missing.html",404},
 }{
  r:=httptest.NewRequest(tc.method,tc.url,strings.NewReader(""))
  w:=httptest.NewRecorder();staticHandler(webAssets()).ServeHTTP(w,r)
  if w.Code!=tc.code{t.Errorf("%s %s => %d, want %d",tc.method,tc.url,w.Code,tc.code)}
 }
}
