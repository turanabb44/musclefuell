// Giriş Məntiqi və Səhifələr Arası Əlaqə
        document.getElementById("loginForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const username = document.getElementById("user").value;
            const pass = document.getElementById("pass").value;

            if(pass.length < 8) {
                alert("Şifrə minimum 8 simvol olmalıdır!");
                return;
            }

            // 1. Məlumatı Brauzer Yaddaşına yazırıq (Əlaqə yaradırıq)
            localStorage.setItem("muscleUser", username);
            localStorage.setItem("isAuth", "true");

            // 2. Paneli işə salırıq
            activateDashboard(username);
        });

        // Paneli göstərən funksiya
        function activateDashboard(name) {
            document.querySelector(".login-box").style.display = "none";
            const dash = document.getElementById("userDashboard");
            dash.style.display = "grid";
            document.getElementById("displayUser").innerText = name;
        }

        // Səhifə yüklənəndə yoxla: Əgər əvvəlcədən daxil olubsa, birbaşa paneli göstər
        window.onload = function() {
            const savedUser = localStorage.getItem("muscleUser");
            const isAuth = localStorage.getItem("isAuth");

            if(isAuth === "true") {
                activateDashboard(savedUser);
            }
        };

        // Çıxış funksiyası
        function logout() {
            localStorage.clear();
            window.location.reload();
        }   