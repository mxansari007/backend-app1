package com.example.mywebapp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;


@RestController
class studentController{

	HashMap<Integer, Student> mp = new HashMap<>();
	Integer id=1;

	@PostMapping("/createUser")
	String createUser(@RequestBody Student s){
		s.setId(id);
		mp.put(id,s);
		id++;
		return "data is saved";
	}


	@GetMapping("/getUser/{id}")
	Student getStudent(@PathVariable Integer id){
		return mp.get(id);
	}


	@GetMapping("/getAllUsers")
	List<Student> getAllUsers(){
		return new ArrayList<>(mp.values());
	}

	@PutMapping("/updateAge/{id}")
	String updateAge(@RequestBody Integer age, @PathVariable Integer id){
		Student s = mp.get(id);
		s.setAge(age);
		mp.put(id,s);
		return "data is updated";
	}

}




@SpringBootApplication
public class MywebappApplication {

	public static void main(String[] args) {
		SpringApplication.run(MywebappApplication.class, args);
	}

}
