const request = require("supertest");
const shortid = require("shortid")
const jwt = require("jsonwebtoken");

const server = require("../server.js");

const db = require("../../data/db-config.js");
const Category = require("../../data/helpers/category-model.js");
const secret = require("../../data/secrets.js")

const authenticator = require("../../middleware/authenticator.js")


const token = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MzUsInVzZXJuYW1lIjoiZnJlZF8yIiwiaWF0IjoxNTg4MzQ0MzE4LCJleHAiOjE1ODg0MzA3MTh9.2RfB3yV23wGG02hCg4wDq4yOWWdFEFidGXubYxE2Gdk`

describe("Categories router - endpoints", function() {
    describe("get categories /", function() {
        beforeEach(() => {
            return db("category")
        })
       
        it("getting all categories", function() {
            return request(server)
            .get("/api/categories/")
            .then((res) => {
                expect(res.status).toEqual(200);
            })
            
        })

        it("checking 'response type' ", function() {
            return request(server)
            .get("/api/categories/")
            .then((res) => {
                expect(res.type).toBe("application/json")
            })
            
        })

        
    })

    // GET ALL
    describe("get categories /:id", function() {
        beforeEach(() => {
            return db("category")
        })
       
        it("getting categories by id", function() {
            return request(server)
            .get("/api/categories/:id")
            .then((res) => {
                expect(res.status).toEqual(200);
            })
            
        })

        it("checking 'response type' ", function() {
            return request(server)
            .get("/api/categories/:id")
            .then((res) => {
                expect(res.type).toBe("application/json")
            })
            
        })
        
    })


    // POST 

    
    describe("add category /", function(){
       
        
        it("returns 201 created", function() {

            return request(server)
            .post("/api/categories/")
            .set({Authorization: token})
            .send({name: "PlayStation 2" })
            .then(res => {
                expect(res.status).toEqual(201);
            })
               

        
        })

        it("returns 201 created", async function() {

            await request(server)
            .post("/api/categories/" )
            .set({Authorization: token})
            .send({name: "Gaming Gears"})
            .then(res => {
                expect(res.status).toBe(201);
                // expect(res.type).toBe("application/json")
            })
            
        })
        

        
    })




    
})