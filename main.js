const menuHarga = [
    { produk: 'Nabati keju', harga: 2000 },
    { produk: 'Chuba', harga: 1000 },
    { produk: 'Popcorn karamel', harga: 2500 },
    { produk: 'Choco pie', harga: 3000 },
    { produk: 'Roma kelapa', harga: 9000 },
    { produk: 'Teh pucuk', harga:3500 },
    { produk: 'Foridina', harga:3500 },
    { produk: 'Nutri boost', harga:8000 },
    { produk: 'Milku', harga: 3000 },
    { produk: 'Isoplus', harga:3500 },
];

let namaUser = ['raihan', 'raihan nurcahyo']

function mataUang(rupiah) {
 return 'Rp' + rupiah.toLocaleString('ID-id');
}
function hurufGede(kapital) {
 return kapital.charAt(0).toUpperCase() + kapital.slice(1).toLowerCase();
}

function cekNama(){
    const inputNama = document.getElementById('input-nama')
    let nama = inputNama.value.toLowerCase()


if (nama === "") {
    alert('Namanya di isi dulu dong bre!')
}else if (namaUser.includes(nama)){
    mulaiBelanja(nama)
}else {
    alert('jangan ngaku ngaku anak mika')
    inputNama.value =""
}
}


 function mulaiBelanja(namaLengkap) {
    const displayArea = document.getElementById('display-area')
    const pesanAwal = document.getElementById('pesanAwal')


    let namaPanggilan = namaLengkap.split(' ')[0]
    
    let menuMakan = ""
    menuHarga.forEach((item, index) => {
        menuMakan += `<p style= "margin: 5px 0;"> ${index + 1}. ${item.produk} <span style= "float:right;"> ${mataUang(item.harga)} </span> </p>`;
    });
    
    pesanAwal.textContent= "Sedang mendeteksi nama lu"
    displayArea.innerHTML= '<p>Tunggu sebentar yaa bre...⏳</p>'

    setTimeout(() => {
        displayArea.innerHTML= `
        <div class="menu-makanan">

        <h4 style="text-align:center; margin-top= 0;">Daftar Menu🥨</h4>
        ${menuMakan}
        <p>Note:</p>
        <ul>
        <li>Jika belanja lebih dari Rp40.000 anda mendapatkan diskon Rp10.000</li>
        <li>Belanja hanya bisa satu menu saja</li>
        </ul>
        
        </div>
        
        <div style= "margin-top: 15px;">
        <input type= "text" class="input-makanan" placeholder="Masukan menu disini"
        style= "padding: 8px; border-radius: 20px; border: 1px solid #008000 width: 85%; text-align: center;">
        <button class="btn-masuk" style= "margin-top: 20px; margin: 10px 20px;" onclick="prosesPesanan()"> Cek Ketersediaan</button>
        </div>
        `;
        alert('Akses di terima')
        pesanAwal.textContent= 'Selamat Berbelanja🤗'
    }, 2500)
    
    }
    
