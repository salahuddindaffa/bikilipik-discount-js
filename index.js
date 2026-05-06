/*
Your pseudocode here

//store name WITH any string
//store role with any string
//store birthmoth with any string
//if name equal empaty 
    //display "nama tidak boleh kosong"
 //else
    //if role equal with member baru
        //if birthmonth equal "januari"
            //display variable name with statment "selamat anda berhak mendapatkan voucher diskon sebesar 50%""
        // else 
            //display name with statmen "maaf voucher diskon hanya untuk yang lahir di bulan januari"
    //else if variable role equal data type "member lama"
        //if birthmonth equal data type "januari"
            //display variable name with statment "selamat anda berhak mendapatkan voucher diskon sebesar 30%"
        //else
            //display sting statment trigger variable name "maaf voucher diskon hanya untuk yang lahir di bulan januari"
    //else
        //display string statment trigger variable name "mohon maaf untuk mendapatkan voucher diskon, anda wajib mendaftar dahulu"


*/

let name = "";
let role = "member baru";
let birthMonth = "Januari";
//  your code here

if (name === "") {
   
    console.log("Nama tidak boleh kosong!");
    
} else {
   
    if (role === "member baru") {
        
        if (birthMonth === "Januari") {
            
            console.log(`Selamat ${name}!. Anda berhak mendapatkan voucher diskon sebesar 50%!`);
            
        } else {
            
            console.log(`Maaf ${name}, voucher diskon hanya untuk yang lahir di bulan Januari.`);
        }
        
    } else if (role ==="member lama") {
       
        if (birthMonth === "Januari") {
            
            console.log(`Selamat ${name}!. Anda berhak mendapatkan voucher diskon sebesar 30%!`);
           
        } else {
            
            console.log(`Maaf ${name}, voucher diskon hanya untuk yang lahir di bulan Januari.`);
        }
       
    } else {
       
        console.log(`${name}. Mohon maaf untuk mendapatkan voucher diskon, anda wajib mendaftar dahulu.`);

    }
}