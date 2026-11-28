package com.buyble.backend;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "<h1>Buyble</h1><p>Your next unnecessary necessity. Backend is running!</p>";
    }
}