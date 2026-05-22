function kirimWhatsapp() {

    const nama = document.getElementById("namaClient").value;
    const pesan = document.getElementById("pesanClient").value;

    // gabungkan nama dan pesan
    const isiPesan = `Halo, saya ${nama}. ${pesan}`;

    // encode URL
    const pesanEncode = encodeURIComponent(isiPesan);

    // link whatsapp
    const linkWhatsapp = `https://wa.me/6285784911910?text=${pesanEncode}`;

    // buka whatsapp
    window.open(linkWhatsapp, "_blank");

    // reset form
    document.getElementById("formulir").reset();
}