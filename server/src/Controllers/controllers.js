 
import asssetdata from "../Data/reportdata.json" with {type : "json"}
import { createToken } from "../Utils/utils.js";
import PdfService from "../Services/pdfService.js";

 
import fs from 'fs/promises';
import path from 'path';
 
const usersFile = path.join(process.cwd(), 'src', 'Data', 'userdata.json');

 
async function loadUsers() {
  try {
    const data = await fs.readFile(usersFile, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading userdata.json:', err);
    return { users: [] }; // fallback
  }
}

 
async function saveUsers(userdata) {
  try {
    await fs.writeFile(usersFile, JSON.stringify(userdata, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing userdata.json:', err);
  }
}

 
export const signup = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ status: false, message: 'Please fill all the details' });

    const userdata = await loadUsers();

    // Check if user exists
    const existingUser = userdata.users.find(u => u.email === email);
    if (existingUser)
      return res.status(400).json({ status: false, message: 'User already exists. Please log in.' });

    // Add new user
    userdata.users.push({ email, password });
    await saveUsers(userdata);

    // Generate token
    const token = createToken(email, res);

    return res.status(201).json({
      status: true,
      message: 'Signup successful',
      token,
      user: { email }
    });
  } catch (error) {
    console.error('Error in signup:', error);
    return res.status(500).json({ status: false, message: 'Internal server error' });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ status: false, message: 'Please fill all the details' });

    const userdata = await loadUsers();
    const user = userdata.users.find(u => u.email === email);

    if (!user || user.password !== password)
      return res.status(404).json({ status: false, message: 'Invalid credentials' });

    // Generate token
    const token = createToken(email, res);

    return res.status(200).json({
      status: true,
      message: 'Login successful',
      token,
      user: { email }
    });
  } catch (error) {
    console.error('Error in login:', error);
    return res.status(500).json({ status: false, message: 'Internal server error' });
  }
};


export const generate_report = async(req,res) =>{
    try {

 
        const {session_id} = req.params;



        console.log(session_id)

        if(!session_id){
            return res.status(400).json({
                status : false,
                message : "Please enter session id"
            })
        }
         

        // finding the report from the reportdata.json file

        let findReport = asssetdata.assessmentdata.find(report => report.session_id === session_id);

        if(!findReport){
            return res.status(404).json({
                status : false,
                message : "Report not found"
            })
        }

           
         // here we are calling the pdf service to generate the pdf
        let {pdfFileName , pdfFilePath} = await PdfService.generateReport(session_id, findReport);

       console.log("pdfFilePath and pdfFileName",pdfFileName,pdfFilePath)


    return res.status(200).json({
                status : true,
                message : "pdf successfully generated",
                pdfFileName,
                pdfFilePath
                
            })

        
    } catch (error) {
        console.log("error in generatepdf",error);
        return res.status(500).json({
            status : false,
            message : "Internal server error"
        })
    }
}


export const authCheckController = async(req,res) =>{
  try {
    if(!req.user){
        return res.status(401).json({
            status : false,
            message : "Unauthorized"
        })
    }

    return res.status(200).json({
        status : true,
        message : "Authorized",
        user : req.user
    })
  } catch (error) {
    console.log("error in authCheckController",error);
        return res.status(500).json({
            status : false,
            message : "Internal server error"
        })
  }
}

export const logout = async(req,res) =>{
  try {
    
     res.clearCookie("token" , null)

     return res.status(200).json({
    status : true,
    message : "Logout successful"
     })
  } catch (error) {
    console.log("Error while logout" , error)
  }
}
 