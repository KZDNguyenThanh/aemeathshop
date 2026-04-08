import { Button } from "@/components/ui/button";
import Container from "@/components/Container";
import React from "react";

const Home = () => {
  return (
    <Container className="p-10 bg-shop-light-pink">
      <h2 className="text-xl font-semibold">Home</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut in fugiat
        natus qui iste voluptatum assumenda illum dolorum, quaerat iure officiis
        facilis enim, voluptatibus eligendi harum? Maxime iure quos alias?
      </p>
      <Button>meow</Button>
    </Container>
  );
};

export default Home;
