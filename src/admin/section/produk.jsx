import useProduk from '../../js/adminRole/useProduk'
import EditorProduk from '../../js/adminRole/ckEditor'

function UploadProduk({
    form,
    kategori,
    handleChange,
    handleImageChange,
    handleEditorChange,
    handleSubmit,
    handleCancelUpload,
    submitting,
    paketEnabled,
    paketForm,
    pakets,
    atribut,
    handlePaketToggle,
    handlePaketChange,
    handlePaketItemChange,
    handleAddPaketItem,
    handleRemovePaketItem,
    handleAddPaket,
    handleRemovePaket,
    handleTambahPaket
}) {

    return (
        <form
            className="admin-produk-upload-form"
            onSubmit={handleSubmit}
            encType="multipart/form-data"
        >
            <div className="admin-produk-upload-grid">
                <div className="admin-produk-upload-main">
                    <div className="admin-produk-card">
                        <div className="admin-produk-card-header">
                            <h2>Informasi Produk</h2>
                        </div>

                        <div className="admin-produk-card-body">
                            <div className="admin-produk-field">
                                <label htmlFor="judul">
                                    Judul Produk
                                </label>

                                <input
                                    id="judul"
                                    name="judul"
                                    type="text"
                                    value={form.judul}
                                    onChange={handleChange}
                                    placeholder="Masukkan judul produk"
                                    required
                                />
                            </div>

                            <div className="admin-produk-field">
                                <label htmlFor="ringkasan">
                                    Ringkasan
                                </label>

                                <textarea
                                    id="ringkasan"
                                    name="ringkasan"
                                    rows="4"
                                    value={form.ringkasan}
                                    onChange={handleChange}
                                    placeholder="Tulis ringkasan singkat produk"
                                    required
                                />
                            </div>

                            <div className="admin-produk-field">
                                <label htmlFor="harga">
                                    Harga Utama
                                </label>

                                <div className="admin-produk-input-prefix">
                                    <span>Rp</span>

                                    <input
                                        id="harga"
                                        name="harga"
                                        type="number"
                                        min="0"
                                        value={form.harga ?? ''}
                                        onChange={handleChange}
                                        placeholder="0"
                                        required
                                    />
                                </div>

                                <span className="admin-produk-help">
                                    Harga utama atau harga dasar produk.
                                </span>
                            </div>

                            <div className="admin-produk-field-row">
                                <div className="admin-produk-field">
                                    <label htmlFor="meta_1">
                                        Meta 1
                                    </label>

                                    <input
                                        id="meta_1"
                                        name="meta_1"
                                        type="text"
                                        value={form.meta_1}
                                        onChange={handleChange}
                                        placeholder="Contoh: Private"
                                    />
                                </div>

                                <div className="admin-produk-field">
                                    <label htmlFor="meta_2">
                                        Meta 2
                                    </label>

                                    <input
                                        id="meta_2"
                                        name="meta_2"
                                        type="text"
                                        value={form.meta_2}
                                        onChange={handleChange}
                                        placeholder="Contoh: Half Day"
                                    />
                                </div>
                            </div>

                            <div className="admin-produk-field-row">
                                <div className="admin-produk-field">
                                    <label htmlFor="label_aksi">
                                        Label Aksi
                                    </label>

                                    <input
                                        id="label_aksi"
                                        name="label_aksi"
                                        type="text"
                                        value={form.label_aksi}
                                        onChange={handleChange}
                                        placeholder="Contoh: Explore experience"
                                    />
                                </div>

                                <div className="admin-produk-field">
                                    <label htmlFor="slug">
                                        Slug
                                    </label>

                                    <input
                                        id="slug"
                                        name="slug"
                                        type="text"
                                        value={form.slug}
                                        onChange={handleChange}
                                        placeholder="contoh: jakarta-after-dark"
                                        required
                                    />

                                    <span className="admin-produk-help">
                                        Digunakan sebagai alamat URL produk.
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="admin-produk-card">
                        <div className="admin-produk-card-header">
                            <h2>Gambar Produk</h2>
                        </div>

                        <div className="admin-produk-card-body">
                            <div className="admin-produk-field">
                                <label htmlFor="gambar">
                                    Thumbnail
                                </label>

                                <input
                                    id="gambar"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={handleImageChange}
                                    required
                                />

                                <span className="admin-produk-help">
                                    Gambar utama produk yang digunakan sebagai
                                    thumbnail.
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="admin-produk-card">
                        <div className="admin-produk-card-header">
                            <h2>Deskripsi Produk</h2>
                        </div>

                        <div className="admin-produk-card-body">
                            <div className="admin-produk-field">
                                <label>
                                    Deskripsi
                                </label>

                                <EditorProduk
                                    value={form.deskripsi}
                                    onChange={handleEditorChange}
                                    judul={form.judul}
                                />

                                <span className="admin-produk-help">
                                    Tulis deskripsi lengkap produk dan tambahkan
                                    gambar langsung melalui editor.
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="admin-produk-upload-sidebar">
                    <div className="admin-produk-card">
                        <div className="admin-produk-card-header">
                            <h2>Paket Produk</h2>
                        </div>

                        <div className="admin-produk-card-body">
                            <div className="admin-produk-paket-toggle">
                                <div>
                                    <strong>
                                        Produk memiliki paket
                                    </strong>

                                    <span>
                                        Aktifkan jika produk memiliki pilihan paket.
                                    </span>
                                </div>

                                <label className="admin-produk-switch">
                                    <input
                                        type="checkbox"
                                        checked={paketEnabled}
                                        onChange={handlePaketToggle}
                                    />

                                    <span className="admin-produk-switch-slider"></span>
                                </label>
                            </div>

                            {paketEnabled && (
                                <div className="admin-produk-paket-content">
                                    <div className="admin-produk-field">
                                        <label htmlFor="paketNama">
                                            Nama Paket
                                        </label>

                                        <input
                                            id="paketNama"
                                            name="nama"
                                            type="text"
                                            value={paketForm.nama}
                                            onChange={handlePaketChange}
                                            placeholder="Contoh: Paket Reguler"
                                        />
                                    </div>

                                    <div className="admin-produk-field">
                                        <label htmlFor="paketHarga">
                                            Harga Paket
                                        </label>

                                        <div className="admin-produk-input-prefix">
                                            <span>Rp</span>

                                            <input
                                                id="paketHarga"
                                                name="harga"
                                                type="number"
                                                min="0"
                                                value={paketForm.harga}
                                                onChange={handlePaketChange}
                                                placeholder="0"
                                            />
                                        </div>

                                        <span className="admin-produk-help">
                                            Harga ini merupakan harga final untuk
                                            paket yang dipilih.
                                        </span>
                                    </div>

                                    <div className="admin-produk-paket-detail">
                                        <div className="admin-produk-paket-list-header">
                                            <strong>
                                                Detail Paket
                                            </strong>
                                        </div>

                                        {paketForm.items.length === 0 ? (
                                            <p className="admin-produk-paket-empty">
                                                Belum ada detail paket.
                                            </p>
                                        ) : (
                                            paketForm.items.map((item) => (
                                                <div
                                                    className="admin-produk-paket-detail-row"
                                                    key={item.id}
                                                >
                                                    <div className="admin-produk-field">
                                                        <label>
                                                            Jenis Atribut
                                                        </label>

                                                        <select
                                                            value={item.attribute_id}
                                                            onChange={(event) =>
                                                                handlePaketItemChange(
                                                                    item.id,
                                                                    'attribute_id',
                                                                    event.target.value
                                                                )
                                                            }
                                                        >
                                                            <option value="">
                                                                Pilih atribut
                                                            </option>

                                                            {atribut.map(
                                                                (itemAtribut) => (
                                                                    <option
                                                                        key={
                                                                            itemAtribut.id
                                                                        }
                                                                        value={
                                                                            itemAtribut.id
                                                                        }
                                                                    >
                                                                        {
                                                                            itemAtribut.nama
                                                                        }
                                                                    </option>
                                                                )
                                                            )}
                                                        </select>
                                                    </div>

                                                    <div className="admin-produk-field">
                                                        <label>
                                                            Value
                                                        </label>

                                                        <input
                                                            type="text"
                                                            value={item.value}
                                                            onChange={(event) =>
                                                                handlePaketItemChange(
                                                                    item.id,
                                                                    'value',
                                                                    event.target.value
                                                                )
                                                            }
                                                            placeholder="Masukkan value"
                                                        />
                                                    </div>

                                                    <button
                                                        type="button"
                                                        className="admin-produk-paket-detail-delete"
                                                        onClick={() =>
                                                            handleRemovePaketItem(
                                                                item.id
                                                            )
                                                        }
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            ))
                                        )}

                                        <div className="admin-produk-paket-add-field">
                                            <button
                                                type="button"
                                                className="admin-produk-secondary-button"
                                                onClick={handleAddPaketItem}
                                            >
                                                + Tambah Detail
                                            </button>
                                        </div>
                                    </div>

                                    <div className="admin-produk-paket-actions">
                                        <button
                                            type="button"
                                            className="admin-produk-secondary-button"
                                            onClick={handleTambahPaket}
                                        >
                                            + Tambah Paket
                                        </button>
                                    </div>

                                    <div className="admin-produk-paket-list">
                                        <div className="admin-produk-paket-list-header">
                                            <strong>
                                                Daftar Paket
                                            </strong>
                                        </div>

                                        {pakets.length === 0 ? (
                                            <p className="admin-produk-paket-empty">
                                                Belum ada paket yang ditambahkan.
                                            </p>
                                        ) : (
                                            <div className="admin-produk-paket-table-wrapper">
                                                <table className="admin-produk-paket-table">
                                                    <thead>
                                                        <tr>
                                                            <th>
                                                                Nama Paket
                                                            </th>

                                                            <th>
                                                                Harga
                                                            </th>

                                                            <th>
                                                                Detail
                                                            </th>

                                                            <th>
                                                                Aksi
                                                            </th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>
                                                        {pakets.map(
                                                            (paket) => (
                                                                <tr
                                                                    key={
                                                                        paket.id
                                                                    }
                                                                >
                                                                    <td>
                                                                        {
                                                                            paket.nama
                                                                        }
                                                                    </td>

                                                                    <td>
                                                                        Rp
                                                                        {new Intl.NumberFormat(
                                                                            'id-ID'
                                                                        ).format(
                                                                            paket.harga
                                                                        )}
                                                                    </td>

                                                                    <td>
                                                                        {
                                                                            paket
                                                                                .items
                                                                                .length
                                                                        }{' '}
                                                                        detail
                                                                    </td>

                                                                    <td>
                                                                        <button
                                                                            type="button"
                                                                            className="admin-produk-paket-delete"
                                                                            onClick={() =>
                                                                                handleRemovePaket(
                                                                                    paket.id
                                                                                )
                                                                            }
                                                                        >
                                                                            Hapus
                                                                        </button>
                                                                    </td>
                                                                </tr>
                                                            )
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="admin-produk-card">
                        <div className="admin-produk-card-header">
                            <h2>Optimasi SEO</h2>
                        </div>

                        <div className="admin-produk-card-body">
                            <div className="admin-produk-field">
                                <label htmlFor="meta_judul">
                                    Meta Judul
                                </label>

                                <input
                                    id="meta_judul"
                                    name="meta_judul"
                                    type="text"
                                    value={form.meta_judul}
                                    onChange={handleChange}
                                    placeholder="Judul untuk mesin pencari"
                                />
                            </div>

                            <div className="admin-produk-field">
                                <label htmlFor="meta_deskripsi">
                                    Meta Deskripsi
                                </label>

                                <textarea
                                    id="meta_deskripsi"
                                    name="meta_deskripsi"
                                    rows="4"
                                    value={form.meta_deskripsi}
                                    onChange={handleChange}
                                    placeholder="Deskripsi untuk mesin pencari"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="admin-produk-card">
                        <div className="admin-produk-card-header">
                            <h2>Publikasi</h2>
                        </div>

                        <div className="admin-produk-card-body">
                            <div className="admin-produk-field">
                                <label htmlFor="kategori_id">
                                    Kategori
                                </label>

                                <select
                                    id="kategori_id"
                                    name="kategori_id"
                                    value={form.kategori_id}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">
                                        Pilih kategori
                                    </option>

                                    {kategori.map((item) => (
                                        <option
                                            key={item.id}
                                            value={item.id}
                                        >
                                            {item.nama}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="admin-produk-field">
                                <label htmlFor="status">
                                    Status
                                </label>

                                <select
                                    id="status"
                                    name="status"
                                    value={form.status}
                                    onChange={handleChange}
                                >
                                    <option value="draft">
                                        Draft
                                    </option>

                                    <option value="publish">
                                        Publish
                                    </option>
                                </select>
                            </div>

                            <div className="admin-produk-field">
                                <label htmlFor="urutan">
                                    Urutan
                                </label>

                                <input
                                    id="urutan"
                                    name="urutan"
                                    type="number"
                                    min="0"
                                    value={form.urutan}
                                    onChange={handleChange}
                                />

                                <span className="admin-produk-help">
                                    Menentukan posisi produk pada katalog.
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="admin-produk-card">
                        <div className="admin-produk-card-header">
                            <h2>Aksi</h2>
                        </div>

                        <div className="admin-produk-card-body">
                            <button
                                type="submit"
                                className="admin-produk-submit"
                                disabled={submitting}
                            >
                                {submitting ? (
                                    <>
                                        <span className="admin-produk-spinner"></span>
                                        Menyimpan...
                                    </>
                                ) : (
                                    'Simpan Produk'
                                )}
                            </button>

                            <button
                                type="button"
                                className="admin-produk-reset"
                                onClick={handleCancelUpload}
                                disabled={submitting}
                            >
                                Reset
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    )
}

export default function Produk() {
    const {
        produk,
        kategori,
        atribut,
        loading,
        submitting,
        showUpload,
        form,
        openUpload,
        handleChange,
        handleEditorChange,
        handleImageChange,
        handleSubmit,
        handleEdit,
        handleDelete,
        handleCancelUpload,
        handleTambahPaket,
        paketEnabled,
        paketForm,
        pakets,
        handlePaketToggle,
        handlePaketChange,
        handlePaketItemChange,
        handleAddPaketItem,
        handleRemovePaketItem,
        handleRemovePaket
    } = useProduk()

    return (
        <section className="admin-produk-section">
            <div className="admin-produk-header">
                <div className="admin-produk-heading">
                    <span className="admin-produk-eyebrow">
                        PRODUCT MANAGEMENT
                    </span>

                    <h1>
                        {showUpload ? 'Tambah Produk' : 'Produk'}
                    </h1>

                    <p>
                        {showUpload
                            ? 'Tambahkan produk atau layanan baru.'
                            : 'Kelola seluruh produk dan layanan hotel.'}
                    </p>
                </div>

                <div className="admin-produk-header-action">
                    {showUpload ? (
                        <button
                            type="button"
                            className="admin-produk-back"
                            onClick={handleCancelUpload}
                        >
                            Kembali
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="admin-produk-add"
                            onClick={openUpload}
                        >
                            + Tambah Layanan
                        </button>
                    )}
                </div>
            </div>

            {showUpload ? (
                <div className="admin-produk-upload-layout">
                    <UploadProduk
                        form={form}
                        handleChange={handleChange}
                        kategori={kategori}
                        handleEditorChange={handleEditorChange}
                        handleImageChange={handleImageChange}
                        handleSubmit={handleSubmit}
                        handleCancelUpload={handleCancelUpload}
                        submitting={submitting}
                        paketEnabled={paketEnabled}
                        paketForm={paketForm}
                        pakets={pakets}
                        atribut={atribut}
                        handlePaketToggle={handlePaketToggle}
                        handlePaketChange={handlePaketChange}
                        handlePaketItemChange={handlePaketItemChange}
                        handleAddPaketItem={handleAddPaketItem}
                        handleRemovePaketItem={handleRemovePaketItem}
                        handleRemovePaket={handleRemovePaket}
                        handleTambahPaket={handleTambahPaket}
                    />
                </div>
            ) : (
                <div className="admin-produk-table-wrapper">
                    <table className="admin-produk-table">
                        <thead>
                            <tr>
                                <th>No</th>
                                <th>Gambar</th>
                                <th>Produk</th>
                                <th>Kategori</th>
                                <th>Status</th>
                                <th>Urutan</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td
                                        colSpan="7"
                                        className="admin-produk-empty"
                                    >
                                        Memuat data produk...
                                    </td>
                                </tr>
                            ) : produk.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="7"
                                        className="admin-produk-empty"
                                    >
                                        Belum ada produk.
                                    </td>
                                </tr>
                            ) : (
                                produk.map((item, index) => (
                                    <tr key={item.id}>
                                        <td>{index + 1}</td>

                                        <td>
                                            <img
                                                src={`http://localhost:3000${item.gambar}`}
                                                alt={item.judul}
                                                className="admin-produk-thumbnail"
                                            />
                                        </td>

                                        <td>
                                            <div className="admin-produk-name">
                                                {item.judul}
                                            </div>

                                            <div className="admin-produk-slug">
                                                /{item.slug}
                                            </div>
                                        </td>

                                        <td>
                                            {item.kategori}
                                        </td>

                                        <td>
                                            <span
                                                className={`admin-produk-status admin-produk-status-${item.status}`}
                                            >
                                                {item.status === 'publish'
                                                    ? 'Published'
                                                    : 'Draft'}
                                            </span>
                                        </td>

                                        <td>
                                            {item.urutan}
                                        </td>

                                        <td>
                                            <div className="admin-produk-actions">
                                                <button
                                                    type="button"
                                                    className="admin-produk-action admin-produk-edit"
                                                    onClick={() =>
                                                        handleEdit(item.id)
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    type="button"
                                                    className="admin-produk-action admin-produk-delete"
                                                    onClick={() =>
                                                        handleDelete(item.id)
                                                    }
                                                >
                                                    Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    )
}