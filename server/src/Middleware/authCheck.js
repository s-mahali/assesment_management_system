import { decodeToken } from "../Utils/utils.js";
import userdata from "../Data/userdata.json"with {type : "json"};


export const authCheck = async(req,res,next) =>{
    try {
        let token = req.cookies.token;

        if(!token){
            return res.status(401).json({ status: false, message: 'No token provided. Please log in.' });
        }

        const decodedToken = decodeToken(token);

        console.log("Decoded Token in authCheck:", decodedToken);   

        if(!decodedToken){
            return res.status(401).json({ status: false, message: 'Invalid token. Please log in again.' });
        }

         let findUser = userdata.users.find(user => user.email === decodedToken.payload);

        if(!findUser){
            return res.status(404).json({ status: false, message: 'User not found. Please sign up.' });
        }



        
         
            req.user = findUser.email;  
        next();
    } catch (error) {
        console.log("Error in authCheck middleware:", error);
        return res.status(500).json({ status: false, message: 'Internal server error' });
    }
}