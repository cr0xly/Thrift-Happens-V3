//Backend server for Thrift Happens online shop
//Imports
import express, { type Express } from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import ClothesItem from "./models/clothesItem";
import User from "./models/user";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { authenticateUser, requireAdmin } from "./middleware/authMiddleware";

//Constants Variable
const server: Express = express();
const port: Number = 3000;
const { MONGO_URI, JWT_SECRET } = process.env;

//Middleware
server.use(express.urlencoded({ extended: true }));
server.use(express.json());
server.use(cors());

//Connect to DB and Start the server
if (!MONGO_URI || !JWT_SECRET) {
  throw new Error("Mongo URI or JWT Secret is not found in .env file");
}
mongoose
  .connect(MONGO_URI)
  .then(() =>
    server.listen(port, () => {
      console.log(`Connected to DB\nServer is on port ${port}`);
    }),
  )
  .catch((error) => console.log(error));

//Routes
server.get("/", (request, response) => {
  response.send("Server is Live");
});

//GET data api route
server.get("/data", async (request, response) => {
  try {
    const data = await ClothesItem.find();
    response.status(200).send(data);
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});

//POST route to add a clothing item to the DB
server.post(
  "/data",
  authenticateUser,
  requireAdmin,
  async (request, response) => {
    const {
      id,
      name,
      image,
      fit,
      category,
      size,
      color,
      description,
      price,
      quantity,
      itemQuantity,
    } = request.body;
    const newArticle = new ClothesItem({
      id,
      name,
      image,
      fit,
      category,
      size,
      color,
      description,
      price,
      quantity,
      itemQuantity,
    });
    try {
      await newArticle.save();
      response.status(200).send({
        message: `The new item with id ${id} has been added sucessfully`,
      });
    } catch (error) {
      console.log(error);
      response.status(500).send(error);
    }
  },
);

//DELETE route to delete one clothing article by id
server.delete(
  "/data/:id",
  authenticateUser,
  requireAdmin,
  async (request, response) => {
    //because param will convert ID to string,
    //id needs to be reconverted to number to abide by the model schema
    const id = Number(request.params.id);
    try {
      await ClothesItem.findOneAndDelete({ id });
      response
        .status(200)
        .send({ message: `Item with ID ${id} has been successfully deleted` });
    } catch (error) {
      console.log(error);
      response.status(500).send(error);
    }
  },
);

//PATCH route to edit(patch) one clothing article by id
server.patch(
  "/data/:id",
  authenticateUser,
  requireAdmin,
  async (request, response) => {
    const id = Number(request.params.id);
    const clothesArticle = request.body;
    try {
      await ClothesItem.findOneAndUpdate({ id }, { ...clothesArticle });
      response
        .status(200)
        .send({ message: `Item with id ${id} has been patched successfully` });
    } catch (error) {
      console.log(error);
      response.status(500).send(error);
    }
  },
);

//POST register route
server.post("/register", async (req, res) => {
  const { username, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      username,
      password: hashedPassword,
      role: "customer",
    });
    await newUser.save();
    res
      .status(200)
      .send({ message: `User ${username} registered successfully` });
  } catch (error) {
    if (
      error instanceof mongoose.mongo.MongoServerError &&
      error.code === 11000
    ) {
      return res.status(409).send({ message: "Username already exists" });
    }
    return res.status(500).send({
      message: "Unable to register. Please try again.",
    });
  }
});

//POST login route to authenticate user and return JWT token
server.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    // first check if user exists on the DB
    const user = await User.findOne({ username });
    if (!user) {
      return res
        .status(400)
        .send({ message: "Incorrect username or password" });
    }
    // if user exists, compare the password with the hashed password in the DB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .send({ message: "Incorrect username or password" });
    }
    const token = jwt.sign(
      { id: user._id, username, role: user.role },
      JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );
    res.status(200).send({ token: token, message: "User is authenticated" });
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
});
