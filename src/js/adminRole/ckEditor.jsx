import { useEffect, useRef } from 'react'
import { CKEditor } from '@ckeditor/ckeditor5-react'
import {
    ClassicEditor,
    Essentials,
    Paragraph,
    Heading,
    Bold,
    Italic,
    Underline,
    Strikethrough,
    Link,
    List,
    BlockQuote,
    Image,
    ImageUpload
} from 'ckeditor5'
import 'ckeditor5/ckeditor5.css'

const API_URL = 'http://localhost:3000'

class ProductUploadAdapter {
    constructor(loader, titleRef) {
        this.loader = loader
        this.titleRef = titleRef
        this.controller = null
    }

    async upload() {
        const file = await this.loader.file
        const title = this.titleRef.current.trim()

        if (!title) {
            throw new Error(
                'Isi judul produk terlebih dahulu sebelum menambahkan gambar.'
            )
        }

        const formData = new FormData()

        formData.append('upload', file)
        formData.append('judul', title)

        this.controller = new AbortController()

        const response = await fetch(
            `${API_URL}/api/admin/produk/upload-image`,
            {
                method: 'POST',
                credentials: 'include',
                body: formData,
                signal: this.controller.signal
            }
        )

        const responseText = await response.text()

        let data

        try {
            data = JSON.parse(responseText)
        } catch (error) {
            console.error(
                'Respons upload bukan JSON:',
                response.status,
                responseText
            )

            throw new Error(
                `Server mengembalikan respons tidak valid. Status: ${response.status}`
            )
        }

        if (!response.ok || !data.success) {
            throw new Error(
                data.message || 'Gagal mengunggah gambar.'
            )
        }

        if (!data.data?.url) {
            throw new Error(
                'URL gambar tidak ditemukan dari server.'
            )
        }

        return {
            default: data.data.url
        }
    }

    abort() {
        this.controller?.abort()
    }
}

export default function EditorProduk({
    value,
    onChange,
    judul
}) {
    const titleRef = useRef(judul || '')

    useEffect(() => {
        titleRef.current = judul || ''
    }, [judul])

    return (
        <div className="admin-produk-editor">
            <CKEditor
                editor={ClassicEditor}
                data={value || ''}
                config={{
                    licenseKey: 'GPL',
                    plugins: [
                        Essentials,
                        Paragraph,
                        Heading,
                        Bold,
                        Italic,
                        Underline,
                        Strikethrough,
                        Link,
                        List,
                        BlockQuote,
                        Image,
                        ImageUpload
                    ],
                    toolbar: [
                        'undo',
                        'redo',
                        '|',
                        'heading',
                        '|',
                        'bold',
                        'italic',
                        'underline',
                        'strikethrough',
                        '|',
                        'link',
                        '|',
                        'bulletedList',
                        'numberedList',
                        '|',
                        'blockQuote',
                        '|',
                        'uploadImage'
                    ]
                }}
                onReady={(editor) => {
                    const fileRepository =
                        editor.plugins.get('FileRepository')

                    fileRepository.createUploadAdapter = (loader) => {
                        return new ProductUploadAdapter(
                            loader,
                            titleRef
                        )
                    }

                    console.log(
                        'CKEditor Produk berhasil dimuat'
                    )
                }}
                onError={(error, details) => {
                    console.error(
                        'CKEditor Produk gagal dimuat:',
                        error
                    )

                    console.error(
                        'Detail:',
                        details
                    )
                }}
                onChange={(event, editor) => {
                    onChange(editor.getData())
                }}
            />
        </div>
    )
}