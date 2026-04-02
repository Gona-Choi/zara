import { useEffect, useState } from "react"
import React from 'react'
import ProductCard from "../component/ProductCard"
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";


const ProductAll = () => {
    const [productList, setProductList] = useState([])
    const getProducts=async()=>{
        let url = `https://my-json-server.typicode.com/Gona-Choi/zara/products`
        let response = await fetch(url);
        let data = await response.json();
        setProductList(data)
    }
    
    useEffect(()=>{
        getProducts()
    },[])
    
  return (
    <div>
        <Container>
        <Row className="card-padding">
            {productList.map((item)=>(
                <Col md={3} sm={12}>
                    <ProductCard item={item}/>
                </Col>
            ))}
        </Row>
      </Container>
    </div>
  )
}

export default ProductAll