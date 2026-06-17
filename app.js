function login() {
  
  
  let username =
    document.getElementById("username").value.trim();
  
  
  let password =
    document.getElementById("password").value.trim();
  
  
  
  if (username === "" || password === "") {
    
    alert("اكتب اسم المستخدم وكلمة المرور");
    
    return;
    
  }
  
  
  
  // حساب الأدمن
  
  if (username === "admin" && password === "123456") {
    
    
    localStorage.setItem(
      "role",
      "admin"
    );
    
    
    window.location.href =
      "admin.html";
    
    
    return;
    
  }
  
  
  
  
  // حسابات الأدمن التي تم إنشاؤها
  
  let users =
    
    JSON.parse(
      localStorage.getItem("users")
    ) || [];
  
  
  
  let found = users.find(function(u) {
    
    
    return (
      
      u.username === username &&
      u.password === password
      
    );
    
    
  });
  
  
  
  
  
  if (found) {
    
    
    
    localStorage.setItem(
      "currentUser",
      JSON.stringify(found)
    );
    
    
    
    
    if (found.type === "security") {
      
      
      window.location.href =
        "security.html";
      
      
      return;
      
      
    }
    
    
    
    
    if (found.type === "monitor") {
      
      
      window.location.href =
        "dashboard.html";
      
      
      return;
      
      
    }
    
    
  }
  
  
  
  
  // إذا لم يجد الحساب
  
  alert("اسم المستخدم أو كلمة المرور غير صحيحة");
  
  
}