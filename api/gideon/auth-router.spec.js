const request = require("supertest");

const server = require("../server.js");

const db = require("../../data/db-config.js");

describe("Registration & Login", function() {
    describe("POST /register", function() {
        beforeEach(() => {
            return db("user")
        })
       
        it("response 201 created", function() {
            return request(server)
            .post("/api/register")
            .send({username: "john", password: "test123", full_name: "john test", phone_number: "222-222-2222", email: "john@gmail.com" })
            .then((res) => {
                expect(res.status).toEqual(201);
            })
            
        })

        it("check 500 error", function() {
            return request(server)
            .post("/api/register")
            .send({error: "john", password: "test123", full_name: "john test", phone_number: "222-222-2222", email: "john@gmail.com" })
            .then((res) => {
                expect(res.status).toEqual(500);
            })
            
        })

        
    })


    describe("POST /login", function() {
        beforeEach(() => {
            return db("user")
        })
       
        it("response 200 OK", function() {
            return request(server)
            .post("/api/login")
            .send({username: "john", password: "test123" })
            .then((res) => {
                expect(res.status).toBe(200);
                
            })
            
        })

        it("check 500 error if replaced 'username' with 'error' ", function() {
            return request(server)
            .post("/api/login")
            .send({error: "john", password: "test123" })
            .then((res) => {
                
                expect(res.status).toBe(500);
            })
            
        })

        
    })

    
})