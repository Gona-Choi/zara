import React, {useEffect, useState} from 'react'
import { useParams } from 'react-router'
import { Container, Row, Col, Dropdown, Button } from "react-bootstrap";

const ProductDetail = () => {
    let{ id } = useParams()
    const[product, setProduct] = useState(null)

    const getProductDetail = async() =>{
        let url = `https://my-json-server.typicode.com/Gona-Choi/zara/products/${id}`
        let response = await fetch(url);
        let data = await response.json()
        console.log(data)
        setProduct(data)
    }   
    useEffect(()=>{
        getProductDetail()
    },[])

  return (
    <Container>
        <Row>
            <Col className='product-img'>
                <img src={product?.img} />
            </Col>
            <Col>
                <h3>{product?.title}</h3>
                <h4>₩{product?.price}</h4>
                <h5>{product?.choice==true?"Conscious Choice":""}</h5>
                <Dropdown>
                    <Dropdown.Toggle variant="outline-dark" id="dropdown-basic">
                        Size
                    </Dropdown.Toggle>

                    <Dropdown.Menu>
                        <Dropdown.Item href="#/action-1">S</Dropdown.Item>
                        <Dropdown.Item href="#/action-2">M</Dropdown.Item>
                        <Dropdown.Item href="#/action-3">L</Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown>
                <p></p>
                <div className="d-grid gap-2">
                    <Button variant="dark" size="lg">Add to cart</Button>
                </div>
                
            </Col>
        </Row>
    </Container>
  )
}

export default ProductDetail