
import contact from "../models/contact.models.js";

export const home = async (req, res)=>{
    
   // res.setHeader('Content-Type', 'Application/Json')

    try{
        const getData = await contact.find()
        if(!getData){
            res.status(404).json({
                success: false,
                message: "Record Not Found!",
            })
        }

        // res.set({
        //         'Content-Type': 'Application/Json',
        //         'Cache-Control': 'no-store',
        //         'X-Content-Type-Options': 'no-sniff'
        // })

        return res.status(200).json({
            success: true,
            message: 'Data fetched successfully',
            count: getData.length,
            data: getData
        })

    }catch(error){
        console.log("error in get method", error)
    }

    /// second method /// no need to mention content type in express js
    // return res
    // .status(200)
    // .set('Cache-Control', 'no-store')
    // .json({
    //     success: true,
    //     message: 'Data fetched successfully',
    //     count: getData.length,
    //     data: getData
    // });
}

export const getSingleUser =async (req, res) =>{
    //console.log( req.params.id)
        try {
            const userId = req.params.id
            const getUser =await contact.findOne({ _id: userId })
            if(!getUser){
                return res.status(404).json({
                    success: false,
                    message: "User Not Found!",
                })
            }
            res.status(200).json({
                success: true,
                message: "Fetched Single User!",
                data: getUser
            })

        }catch (error) {
           // console.log("failed to get user ", error)
            res.status(500).json({
                success: false,
                message: error.message
            })
        }
}

export const createUser = async (req, res) => {
    try {
        const { first_name, last_name, email, mobile_no, address } = req.body
        const store = await contact.create({ first_name, last_name, email, mobile_no, address })
 
        res.status(201).json({
            success: true,
            message: "User Created Successfully!",
            data: store
        })

    } catch (error) {
        console.log("error in user creation")
        return res.status(500).json({
            success: false,
            message: "Something went wrong!",
            error: error.message
        })
    }
}

export const updateUser =async (req, res) => {
    try {
        const update_id = req.params.id
        const { first_name, last_name, email, mobile_no, address } = req.body

        const updateUser = await contact.findByIdAndUpdate(update_id, req.body , {new:true})
        if(!updateUser){
            res.status(404).json({
                success: true,
                message: "record not updated!"
                
            })
        }

          res.status(200).json({
                success: true,
                message: "record updated!",
                data: updateUser
            })


    } catch (error) {
       
        return res.status(500).json({
            success: false,
            message: "Something went wrong!",
            error: error.message
        })
    }
}

export const deleteUser =async (req, res) =>{
    try {
        const deleteUser = await contact.findByIdAndDelete(req.params.del_id)
        if(!deleteUser){
            return res.status(404).json({
                success: false,
                message: "User not found!"
            })
          
        }

          res.status(200).json({
                success: true,
                message: "record deleted!",
                data: deleteUser
            })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong!",
            error: error.message
        })
    }
}

export const sendingDataToApi = async (req, res) => {
    const response = await fetch(
    "http://localhost:8000/api/web/create-user",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userName: "Rahul1",
            userEmail: "rahul1@gmail.com",
            phoneNumber: "98765432100",
            message: "send data from other project2"
        })
    }
);

const result = await response.json();

console.log(result);

    res.send(result);
}

