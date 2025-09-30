import { useState, useEffect } from "react";
import { postData, updateData } from "./PostApi";

function Form({datas, setDatas, updatePost, setUpdatePost}) {
  const [addData, setAddData] = useState({
    title: "",
    body: ""
  })

  let isEmpty = Object.keys(updatePost).length === 0;


  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setAddData((prev) => ({
        ...prev,
        [name]: value
    }))
  }

  useEffect(() => {
    updatePost && setAddData({
      title: updatePost.title || "",
      body: updatePost.body || "",
    })
  }, [updatePost])
  

  const addPostData = async () => {
    try {
      const res = await postData(addData);
      if (res.status === 200 || res.status === 201) {
        setDatas([...datas, res.data]);
        setAddData({ title: "", body: "" });
      } else {
        console.error("Post failed:", res);
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };
  
  const updatePostData = async () => {
    try {
      const res = await updateData(updatePost.id, addData);
    console.log(res);

    setDatas((prev) => {
      return prev.map((data) => {
        return data.id === updatePost.id ? res.data : data
      })
    })
    } catch (error) {
      console.log(error)
    }
  }

  const onHandleSubmit = (e) => {
    e.preventDefault();
    const action = e.nativeEvent.submitter.value;
  
    if (!addData.title.trim() || !addData.body.trim()) {
      alert("Please enter both title and body");
      return;
    }
    
    if(action === "Add") {
      addPostData();
    } else {
      updatePostData();
    }
  };
  
  
  return (
    <form style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '10px', 
      width: '300px', 
      margin: '50px auto', 
      padding: '20px', 
      border: '1px solid #ccc', 
      borderRadius: '8px', 
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
    }}
    onSubmit={onHandleSubmit}>
      <input
        type="text"
        placeholder="Enter title"
        style={{ 
          padding: '10px', 
          borderRadius: '4px', 
          border: '1px solid #ccc', 
          fontSize: '16px' 
        }}
        name="title"
        value={addData.title}
        onChange={handleInputChange}
      />
      <input
        type="text"
        placeholder="Enter description"
        style={{ 
          padding: '10px', 
          borderRadius: '4px', 
          border: '1px solid #ccc', 
          fontSize: '16px' 
        }}
        name="body"
        value={addData.body}
        onChange={handleInputChange}
      />
      <button
        style={{ 
          padding: '10px', 
          borderRadius: '4px', 
          border: 'none', 
          backgroundColor: '#007bff', 
          color: '#fff', 
          fontSize: '16px', 
          cursor: 'pointer' 
        }}
        value={isEmpty ? "Add" : "Edit"}
      >
        {isEmpty ? "Add" : "Edit"}
      </button>
    </form>
  );
}

export default Form;
