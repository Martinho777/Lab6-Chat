package main

import (
	"fmt"
	"io"
	"net/http"
)

var ChatApi = "https://chat.joelsiervas.online"

func getMessages(w http.ResponseWriter, r *http.Request) {
	resp, _ := http.Get(ChatApi + "/messages")
	defer resp.Body.Close()
	io.Copy(w, resp.Body)
}

func postMessage(w http.ResponseWriter, r *http.Request) {
	resp, _ := http.Post(ChatApi+"/messages", "application/json", r.Body)
	defer resp.Body.Close()
	io.Copy(w, resp.Body)
}

func main() {
	http.Handle("/", http.FileServer(http.Dir("static")))
	http.HandleFunc("/api/messages", func(w http.ResponseWriter, r *http.Request) {
		if r.Method == "GET" {
			getMessages(w, r)
		} else if r.Method == "POST" {
			postMessage(w, r)
		}
	})

	fmt.Println("Server running on port 8000")
	http.ListenAndServe(":8000", nil)
}