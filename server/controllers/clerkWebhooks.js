import user from "../models/user.js";
 import { Webhook } from "svix";
 
 const clerkWebHooks = async (req, res) => {
   try {
       const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);
     // getting headers
     
      const headers = {
          "svix-id": req.headers["svix-id"],
          "svix-timestamp": req.headers["svix-timestamp"],
          "svix-signature": req.headers["svix-signature"]
         };

           // verifyinh headers
           // 
      await whook.verify(JSON.stringify(req.body), headers);
             // getting data from body
             // 
      const { data, type } = req.body;
      
          const userData = {
                 _id : data.id,
                  email : data.email_addresses[0].email_address,
                 username : data.first_name + " " + data.last_name,
                  image : data.image_url,
                 } 
                    // switch cases from differnt events 
                    // 
         switch(type) {
           case "user.created":{
               await user.create(userData);
               break; 
           }
           case "user.updated": { 
                await user.findByIdAndUpdate(data.id, userData);
                 break;
           }
           case "user.deleted": {
                await user.findByIdAndDelete(data.id);
                break;
         }
           default: 
              break;
        }
          res.json({ success : true,  message: "webhook received" });

       } catch (error) {
              console.log(error);
               res.json({success:false , message: error.message });
     } 
        
    };
                

export default clerkWebHooks;
