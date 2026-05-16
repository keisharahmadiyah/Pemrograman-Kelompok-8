document.addEventListener("DOMContentLoaded", function () {
    // Inisialisasi Element Dom
    const formBox = document.querySelector(".form-box");
    const step1 = document.getElementById("step-1");
    const step2 = document.getElementById("step-2");
    const btnNext = document.getElementById("btn-next");
    const btnBack = document.getElementById("btn-back");
    const myItsIdInput = document.getElementById("myits-id");
    const signupForm = document.getElementById("signupForm");
    const resultDiv = document.getElementById("result");

    // 1. Logika Klik Tombol 'Next' pada Form Pertama (myITS ID)
    btnNext.addEventListener("click", function () {
        // Validasi agar input ID tidak dibiarkan kosong
        if (myItsIdInput.value.trim() === "") {
            alert("Silakan masukkan myITS ID Anda terlebih dahulu.");
            myItsIdInput.focus();
            return;
        }

        // Sembunyikan bagian Step 1, munculkan Step 2
        step1.classList.add("hidden");
        step2.classList.remove("hidden");
        
        // Tambahkan class agar style CSS berubah ke bentuk custom oval/hitam
        formBox.classList.add("step-2-active");
    });

    // 2. Logika Klik Tombol 'Kembali' pada Form Kedua
    btnBack.addEventListener("click", function (e) {
        e.preventDefault(); // Mencegah link memicu reload halaman

        // Sembunyikan bagian Step 2, kembalikan ke Step 1
        step2.classList.add("hidden");
        step1.classList.remove("hidden");
        
        // Hapus class agar bentuk CSS kembali melengkung halus ala myITS semula
        formBox.classList.remove("step-2-active");
        
        // Sembunyikan panel data submit jika sebelumnya sudah pernah tampil
        resultDiv.classList.add("hidden");
    });

    // 3. Logika Submit Data Mahasiswa Akhir (Tombol Register)
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault(); // Menahan form agar tidak memicu reload halaman

        // Mengambil seluruh nilai dari input form
        const myItsId = myItsIdInput.value;
        const nama = document.getElementById("nama").value;
        const nim = document.getElementById("nim").value;
        const ttl = document.getElementById("ttl").value;
        const kelas = document.getElementById("kelas").value;

        // Mencetak data ke dalam container hasil registrasi
        resultDiv.innerHTML = `
            <h3 style="color: #f1c40f; margin-bottom: 8px;">Registrasi Sukses!</h3>
            <p><strong>myITS ID:</strong> ${myItsId}</p>
            <p><strong>Nama Lengkap:</strong> ${nama}</p>
            <p><strong>NIM:</strong> ${nim}</p>
            <p><strong>TTL:</strong> ${ttl}</p>
            <p><strong>Kelas:</strong> ${kelas}</p>
        `;
        
        // Memunculkan kotak hasil pengisian ke layar
        resultDiv.classList.remove("hidden");
    });
});