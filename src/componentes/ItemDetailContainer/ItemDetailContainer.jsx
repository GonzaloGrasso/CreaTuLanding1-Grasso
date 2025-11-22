import React, { useEffect, useState } from 'react'
import {getProducto} from "../../asyncmock"
import ItemDetail from '../ItemDetail/ItemDetail'
import { useParams } from 'react-router'

const ItemDetailContainer = () => {

    const [producto, setProducto] = useState(null)
    const params = useParams()

    useEffect(() => {
        getProducto(params.id)
        .then(respuesta => setProducto(respuesta))
    }, [])

    return (
        <div>
            <ItemDetail {...producto} />
        </div>
    )
}

export default ItemDetailContainer