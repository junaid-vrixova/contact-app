
export const getUserFromPostgres = async (req, res) => {

    const url = "http://localhost:8000/api/web/view-user"
    try {
        const response = await fetch(url);
      
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
      // console.log(result);
        res.render('postgresUser/userApi',    {
            success: true,
            message: "User fetched successfully!",
            data: result.data
        })
          
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
 
}

export const showSingleUser = async (req, res) => {
        const sid = req.params.sid
        try {
            const url = `http://localhost:8000/api/web/view-user/${sid}`
            const resp = await fetch(url, {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            const result = await resp.json()
            res.render('postgresUser/show-user', {data: result.data[0]})

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            })
        }
}

export const addUserToPostgres = (req, res) => {
    //res.send("hello user")

    res.render('postgresUser/add-user', { errors: 0, oldData: ''})
}

export const storeUserToPostgres = async (req, res) => {
 
    try {
        const url = "http://localhost:8000/api/web/create-user"
        console.log(req.body)
        const { userName, userEmail, phoneNumber, message } = req.body

        console.log("data sending ....")
        const response = await fetch(url, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ userName, userEmail, phoneNumber, message })
        })
        const result = await response.json()
         console.log(result)
         // Check API response
        if (!response.ok) {
            return res.status(response.status).json({
                success: false,
                message: result.message || "API request failed"
            });
        }
        req.flash('success', 'User created successfully!');
  
        res.redirect("/postgres/get-user");
        
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        })
    }
}
export const editUserToPostgres = async (req, res) => {
    const eid = req.params.eid
    const url = `http://localhost:8000/api/web/view-user/${eid}`
        const resp = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        })

        if (!resp.ok) {
            throw new Error(`HTTP error! Status: ${resp.status}`);
        }

        const result = await resp.json();
   //res.send(result)
      // const { userName, userEmail, phoneNumber, message } = req.body
       res.render('postgresUser/editUser', { errors: 0, oldData: 0, result: result.data[0] })
}

export const updateUserToPostgres = async (req, res) => {
    //console.log(req.params)
    let uid = req.params.uid 
     try {
            const { userName, userEmail, phoneNumber, message } = req.body
            const url = `http://localhost:8000/api/web/update-user/${uid}`

            const resp = await fetch(url, {
                    method: "PUT",
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ userName, userEmail, phoneNumber, message })
            })

            if(!resp){
                throw new Error(`HTTP error! Status: ${resp.status}`);
            }

            const result = await resp.json()
            res.redirect('/postgres/get-user')
     } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
     }
}

export const deleteUserToPostgres = async (req, res) => {
    const did = req.params.did
   // http://localhost:8000/api/web/delete-user/2

    const url = `http://localhost:8000/api/web/delete-user/${did}`;

    try {
        const response = await fetch(url, {
            method: "DELETE"
        });

        const result = await response.json();

      res.redirect('/postgres/get-user')

    } catch (error) {
        console.log(error.message);
    }

   // res.send(did)
}

export const testFlash = (req, res) => {
    req.flash('success', 'Flash message working successfully!');
    return req.session.save((err) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Session save failed');
        }
        return res.redirect('/postgres/get-user');
    });
};

