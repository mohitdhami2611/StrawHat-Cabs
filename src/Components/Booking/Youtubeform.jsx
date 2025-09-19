import { useState } from "react"

function Youtubeform() {

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        channel: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));
    }

    return (
        <form className="inline-flex">
            <label>userName:
                <input type="text"
                name ="username" 
                value={formData.username}
                onChange={handleChange}
                />
            </label>
            <label>email:
                <input type="mail"
                name ="email" 
                value={formData.email}
                onChange={handleChange}
                />
            </label>
            <label>channel:
                <input type="text"
                name ="channel" 
                value={formData.channel}
                onChange={handleChange}
                />
            </label>
            <button>Submit</button>
        </form>
    )
}

export default Youtubeform
