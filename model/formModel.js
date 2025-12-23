import mongoose from "mongoose"
import formSchema from "../schema/formSchema.js"
const formModel=mongoose.model("formData",formSchema,"formData");  //JUST WRITING "formData" AS FIRST PARAMETER => MONGOOSE MAKES IT TO LOWERCASE+PLURALIZESIT RESULTING TO COLLECTION NAME: "formdatas"; SO HERE THE THIRD PARAMETER "formData" MEANS THAT WE HAVE TO ACTUALLY USE THE COLLECTION NAME "formData" WITHOUT PLURALIZING ANYTHING. I.E. "formData" IS ONLY THE ACTUAL NAME OF MY COLLECTION.
export default formModel